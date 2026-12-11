"""Funções compartilhadas pelos scripts preparar_<equipamento>.py.

Cada script lê os materiais-fonte em materiais/equipamentos/<slug>/ (fora do git) e
grava os arquivos públicos em public/equipamentos/<slug>/.
Requer: Pillow, PyMuPDF (pymupdf).
"""

from __future__ import annotations

import base64
import io
import json
import re
import struct
from pathlib import Path

import pymupdf
from PIL import Image

RAIZ = Path(__file__).resolve().parents[2]


def origem(slug: str) -> Path:
    return RAIZ / "materiais" / "equipamentos" / slug


def destino(slug: str) -> Path:
    return RAIZ / "public" / "equipamentos" / slug


def kb(caminho: Path) -> str:
    return f"{caminho.stat().st_size / 1024:,.0f} KB"


# ---------------------------------------------------------------- fotos
def preparar_fotos(arquivos: list[Path], saida: Path, prefixo: str) -> None:
    """Converte as fotos para WebP (qualidade 82), na ordem dada: <prefixo>-01.webp…
    As proporções originais são mantidas."""
    saida.mkdir(parents=True, exist_ok=True)
    for posicao, arquivo in enumerate(arquivos, start=1):
        imagem = Image.open(arquivo).convert("RGB")
        alvo = saida / f"{prefixo}-{posicao:02d}.webp"
        imagem.save(alvo, "WEBP", quality=82, method=6)
        print(f"  {arquivo.name:16s} -> {alvo.name} ({imagem.width}x{imagem.height}, {kb(alvo)})")


# ---------------------------------------------------------------- GLB
def srgb_para_linear(valor: int) -> float:
    c = valor / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_para_linear(cor: str) -> list[float]:
    """"#dddcd6" -> fator RGBA linear para baseColorFactor."""
    cor = cor.lstrip("#")
    return [*(srgb_para_linear(int(cor[i : i + 2], 16)) for i in (0, 2, 4)), 1.0]


def extrair_glb_base64(html: str, padrao: str) -> bytes:
    """Extrai um GLB embutido em base64 no visualizador HTML original.
    `padrao` é uma regex com um grupo capturando o base64."""
    achado = re.search(padrao, html)
    assert achado, f"GLB não encontrado no visualizador ({padrao})"
    return base64.b64decode(achado.group(1))


def ler_glb(dados: bytes) -> tuple[dict, bytes]:
    magia, _versao, _total = struct.unpack_from("<4sII", dados, 0)
    assert magia == b"glTF", "arquivo não é GLB"
    tam_json, tipo_json = struct.unpack_from("<I4s", dados, 12)
    assert tipo_json == b"JSON"
    gltf = json.loads(dados[20 : 20 + tam_json])
    inicio_bin = 20 + tam_json
    tam_bin, tipo_bin = struct.unpack_from("<I4s", dados, inicio_bin)
    assert tipo_bin == b"BIN\x00"
    return gltf, dados[inicio_bin + 8 : inicio_bin + 8 + tam_bin]


def separar_views(gltf: dict, binario: bytes) -> list[bytes]:
    """Conteúdo de cada bufferView, para editar e remontar com escrever_glb."""
    return [
        binario[v.get("byteOffset", 0) : v.get("byteOffset", 0) + v["byteLength"]]
        for v in gltf["bufferViews"]
    ]


def escrever_glb(gltf: dict, views: list[bytes]) -> bytes:
    """Remonta o BIN a partir dos bufferViews (alinhados em 4 bytes)."""
    binario = bytearray()
    for i, conteudo in enumerate(views):
        while len(binario) % 4:
            binario.append(0)
        gltf["bufferViews"][i]["byteOffset"] = len(binario)
        gltf["bufferViews"][i]["byteLength"] = len(conteudo)
        binario.extend(conteudo)
    while len(binario) % 4:
        binario.append(0)
    gltf["buffers"] = [{"byteLength": len(binario)}]
    for view in gltf["bufferViews"]:
        view["buffer"] = 0

    texto = json.dumps(gltf, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    texto += b" " * (-len(texto) % 4)
    total = 12 + 8 + len(texto) + 8 + len(binario)
    return (
        struct.pack("<4sII", b"glTF", 2, total)
        + struct.pack("<I4s", len(texto), b"JSON")
        + texto
        + struct.pack("<I4s", len(binario), b"BIN\x00")
        + bytes(binario)
    )


def material(gltf: dict, nome: str) -> dict:
    achados = [m for m in gltf["materials"] if m["name"] == nome]
    assert len(achados) == 1, f"material '{nome}' não encontrado"
    return achados[0]


def remover_no(gltf: dict, views: list[bytes], nome: str) -> tuple[dict, list[bytes]]:
    """Remove um nó (sem filhos) e tudo que só ele usava: malha, acessores e bufferViews.
    Os índices restantes são remapeados. Canais de animação do nó também saem."""
    indices = [i for i, n in enumerate(gltf["nodes"]) if n.get("name") == nome]
    assert len(indices) == 1, f"nó '{nome}' não encontrado"
    alvo = indices[0]
    assert not gltf["nodes"][alvo].get("children"), "remover_no não trata nós com filhos"

    # 1. Nós: tira o alvo e remapeia referências.
    novo_no = {antigo: novo for novo, antigo in enumerate(i for i in range(len(gltf["nodes"])) if i != alvo)}
    malha_removida = gltf["nodes"][alvo].get("mesh")
    gltf["nodes"] = [n for i, n in enumerate(gltf["nodes"]) if i != alvo]
    for no in gltf["nodes"]:
        if "children" in no:
            no["children"] = [novo_no[c] for c in no["children"] if c != alvo]
    for cena in gltf.get("scenes", []):
        cena["nodes"] = [novo_no[c] for c in cena["nodes"] if c != alvo]
    for animacao in gltf.get("animations", []):
        animacao["channels"] = [c for c in animacao["channels"] if c["target"]["node"] != alvo]
        for canal in animacao["channels"]:
            canal["target"]["node"] = novo_no[canal["target"]["node"]]

    # 2. Malhas: tira a do nó se ninguém mais usa.
    if malha_removida is not None and all(n.get("mesh") != malha_removida for n in gltf["nodes"]):
        nova_malha = {a: n for n, a in enumerate(i for i in range(len(gltf["meshes"])) if i != malha_removida)}
        gltf["meshes"] = [m for i, m in enumerate(gltf["meshes"]) if i != malha_removida]
        for no in gltf["nodes"]:
            if "mesh" in no:
                no["mesh"] = nova_malha[no["mesh"]]

    # 3. Acessores ainda usados (malhas e animações).
    usados: set[int] = set()
    for malha_ in gltf["meshes"]:
        for primitiva in malha_["primitives"]:
            usados.update(primitiva["attributes"].values())
            if "indices" in primitiva:
                usados.add(primitiva["indices"])
            for alvo_morph in primitiva.get("targets", []):
                usados.update(alvo_morph.values())
    for animacao in gltf.get("animations", []):
        for sampler in animacao["samplers"]:
            usados.update((sampler["input"], sampler["output"]))
    novo_acessor = {a: n for n, a in enumerate(sorted(usados))}
    gltf["accessors"] = [gltf["accessors"][a] for a in sorted(usados)]
    for malha_ in gltf["meshes"]:
        for primitiva in malha_["primitives"]:
            primitiva["attributes"] = {k: novo_acessor[v] for k, v in primitiva["attributes"].items()}
            if "indices" in primitiva:
                primitiva["indices"] = novo_acessor[primitiva["indices"]]
            if "targets" in primitiva:
                primitiva["targets"] = [
                    {k: novo_acessor[v] for k, v in t.items()} for t in primitiva["targets"]
                ]
    for animacao in gltf.get("animations", []):
        for sampler in animacao["samplers"]:
            sampler["input"] = novo_acessor[sampler["input"]]
            sampler["output"] = novo_acessor[sampler["output"]]

    # 4. bufferViews ainda usados (acessores e imagens).
    views_usadas = {a["bufferView"] for a in gltf["accessors"] if "bufferView" in a}
    views_usadas |= {im["bufferView"] for im in gltf.get("images", []) if "bufferView" in im}
    nova_view = {v: n for n, v in enumerate(sorted(views_usadas))}
    gltf["bufferViews"] = [gltf["bufferViews"][v] for v in sorted(views_usadas)]
    views = [views[v] for v in sorted(views_usadas)]
    for acessor in gltf["accessors"]:
        if "bufferView" in acessor:
            acessor["bufferView"] = nova_view[acessor["bufferView"]]
    for imagem in gltf.get("images", []):
        if "bufferView" in imagem:
            imagem["bufferView"] = nova_view[imagem["bufferView"]]

    # 5. Materiais que ficaram sem uso continuam (são poucos bytes e não atrapalham).
    return gltf, views


# ---------------------------------------------------------------- livreto
# As fotos dos livretos chegam a 5760 px e vêm em CMYK; para tela, 1600 px em RGB basta.
LADO_MAXIMO_PDF = 1600


def _pixmap_para_pil(pixmap: pymupdf.Pixmap) -> Image.Image:
    if pixmap.alpha:
        pixmap = pymupdf.Pixmap(pixmap, 0)
    if pixmap.n >= 3 and pixmap.colorspace and pixmap.colorspace.n != 3:
        pixmap = pymupdf.Pixmap(pymupdf.csRGB, pixmap)
    modo = "L" if pixmap.n == 1 else "RGB"
    return Image.frombytes(modo, (pixmap.width, pixmap.height), pixmap.samples)


def _definir_imagem(documento: pymupdf.Document, xref: int, largura: int, altura: int, espaco: str) -> None:
    documento.xref_set_key(xref, "Width", str(largura))
    documento.xref_set_key(xref, "Height", str(altura))
    documento.xref_set_key(xref, "ColorSpace", espaco)
    documento.xref_set_key(xref, "BitsPerComponent", "8")
    documento.xref_set_key(xref, "DecodeParms", "null")
    documento.xref_set_key(xref, "Decode", "null")


def _regravar_imagem_pdf(documento: pymupdf.Document, xref: int, smask: int) -> None:
    """Reduz a imagem (e sua máscara de transparência, se houver) e grava como JPEG RGB."""
    foto = _pixmap_para_pil(pymupdf.Pixmap(documento, xref))
    foto.thumbnail((LADO_MAXIMO_PDF, LADO_MAXIMO_PDF), Image.LANCZOS)
    buffer = io.BytesIO()
    foto.save(buffer, "JPEG", quality=75, optimize=True, progressive=True)
    documento.update_stream(xref, buffer.getvalue(), compress=False)
    documento.xref_set_key(xref, "Filter", "/DCTDecode")
    espaco = "/DeviceGray" if foto.mode == "L" else "/DeviceRGB"
    _definir_imagem(documento, xref, foto.width, foto.height, espaco)

    if smask:
        mascara = _pixmap_para_pil(pymupdf.Pixmap(documento, smask)).convert("L")
        mascara = mascara.resize(foto.size, Image.LANCZOS)
        documento.update_stream(smask, mascara.tobytes(), compress=True)
        _definir_imagem(documento, smask, foto.width, foto.height, "/DeviceGray")


def comprimir_livreto(original: Path, alvo: Path) -> None:
    alvo.parent.mkdir(parents=True, exist_ok=True)
    documento = pymupdf.open(original)
    tratadas: set[int] = set()
    for pagina in documento:
        for item in pagina.get_images(full=True):
            xref, smask = item[0], item[1]
            if xref in tratadas:
                continue
            tratadas.add(xref)
            info = documento.extract_image(xref)
            grande = max(info["width"], info["height"]) > LADO_MAXIMO_PDF
            if not grande and len(info["image"]) < 150 * 1024:
                continue
            _regravar_imagem_pdf(documento, xref, smask)
    documento.save(alvo, garbage=4, deflate=True, clean=True)
    documento.close()
    print(f"  {original.name} ({kb(original)}) -> {alvo.name} ({kb(alvo)})")
