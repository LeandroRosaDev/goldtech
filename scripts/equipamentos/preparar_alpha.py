"""Gera os arquivos públicos do equipamento Alpha a partir dos materiais-fonte.

Entrada:  materiais/equipamentos/alpha/   (fora do git: PDFs e visualizador originais)
Saída:    public/equipamentos/alpha/
            imagens/alpha-01.webp … alpha-13.webp
            modelo/alpha.glb, modelo/alpha-com-trilho.glb
            livreto/alpha-livreto.pdf (comprimido)

Uso (na raiz do projeto):  python scripts/equipamentos/preparar_alpha.py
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
ORIGEM = RAIZ / "materiais" / "equipamentos" / "alpha"
DESTINO = RAIZ / "public" / "equipamentos" / "alpha"

# Ordem da galeria: índice do arquivo original "ALPHA (n).png" (0 = "ALPHA.png").
ORDEM_FOTOS = list(range(13))

# Cor padrão do estofado no visualizador original (sRGB 0-255).
BEGE = (205, 184, 146)
PREFIXO_ESTOFADO = "Estofamento"


def kb(caminho: Path) -> str:
    return f"{caminho.stat().st_size / 1024:,.0f} KB"


# ---------------------------------------------------------------- fotos
def preparar_fotos() -> None:
    saida = DESTINO / "imagens"
    saida.mkdir(parents=True, exist_ok=True)
    for posicao, indice in enumerate(ORDEM_FOTOS, start=1):
        nome = "ALPHA.png" if indice == 0 else f"ALPHA ({indice}).png"
        imagem = Image.open(ORIGEM / "imagens" / nome).convert("RGB")
        alvo = saida / f"alpha-{posicao:02d}.webp"
        imagem.save(alvo, "WEBP", quality=82, method=6)
        print(f"  {nome:16s} -> {alvo.name} ({imagem.width}x{imagem.height}, {kb(alvo)})")


# ---------------------------------------------------------------- modelos 3D
def srgb_para_linear(valor: int) -> float:
    c = valor / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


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


def neutralizar_estofado(dados: bytes) -> tuple[bytes, dict]:
    """Troca a textura bege do estofado por uma neutra (luminância) e passa o bege
    para o baseColorFactor. Assim a cor pode ser trocada pelo site e na RA."""
    gltf, binario = ler_glb(dados)
    views = [
        binario[v.get("byteOffset", 0) : v.get("byteOffset", 0) + v["byteLength"]]
        for v in gltf["bufferViews"]
    ]

    materiais = [m for m in gltf["materials"] if m["name"].startswith(PREFIXO_ESTOFADO)]
    assert len(materiais) == 1, "material do estofado não encontrado"
    pbr = materiais[0]["pbrMetallicRoughness"]
    textura = gltf["textures"][pbr["baseColorTexture"]["index"]]
    imagem_info = gltf["images"][textura["source"]]
    indice_view = imagem_info["bufferView"]

    original = Image.open(io.BytesIO(views[indice_view])).convert("RGB")
    # Mesmo cálculo do shader do visualizador original: luminância / 0,74.
    cinza = original.convert("L").point(lambda v: min(255, round(v / 0.74)))
    buffer = io.BytesIO()
    cinza.convert("RGB").save(buffer, "PNG", optimize=True)
    views[indice_view] = buffer.getvalue()
    imagem_info["mimeType"] = "image/png"

    pbr["baseColorFactor"] = [*(srgb_para_linear(c) for c in BEGE), 1.0]
    return escrever_glb(gltf, views), gltf


def preparar_modelos() -> None:
    html = (ORIGEM / "visualizador-offline (1).html").read_text(encoding="utf-8")
    saida = DESTINO / "modelo"
    saida.mkdir(parents=True, exist_ok=True)
    for chave, nome in (("chair", "alpha.glb"), ("rail", "alpha-com-trilho.glb")):
        achado = re.search(chave + r":'([A-Za-z0-9+/=]+)'", html)
        assert achado, f"modelo '{chave}' não encontrado no visualizador"
        glb, gltf = neutralizar_estofado(base64.b64decode(achado.group(1)))
        alvo = saida / nome
        alvo.write_bytes(glb)
        # Confere que o arquivo gerado é lido de volta.
        relido, _ = ler_glb(glb)
        assert len(relido["materials"]) == len(gltf["materials"])
        print(f"  {chave:5s} -> {nome} ({len(relido['materials'])} materiais, {kb(alvo)})")


# ---------------------------------------------------------------- livreto
# As fotos do livreto chegam a 5760 px e vêm em CMYK; para tela, 1600 px em RGB basta.
LADO_MAXIMO_PDF = 1600


def pixmap_para_pil(pixmap: pymupdf.Pixmap) -> Image.Image:
    if pixmap.alpha:
        pixmap = pymupdf.Pixmap(pixmap, 0)
    if pixmap.n >= 3 and pixmap.colorspace and pixmap.colorspace.n != 3:
        pixmap = pymupdf.Pixmap(pymupdf.csRGB, pixmap)
    modo = "L" if pixmap.n == 1 else "RGB"
    return Image.frombytes(modo, (pixmap.width, pixmap.height), pixmap.samples)


def definir_imagem(documento: pymupdf.Document, xref: int, largura: int, altura: int, espaco: str) -> None:
    documento.xref_set_key(xref, "Width", str(largura))
    documento.xref_set_key(xref, "Height", str(altura))
    documento.xref_set_key(xref, "ColorSpace", espaco)
    documento.xref_set_key(xref, "BitsPerComponent", "8")
    documento.xref_set_key(xref, "DecodeParms", "null")
    documento.xref_set_key(xref, "Decode", "null")


def regravar_imagem_pdf(documento: pymupdf.Document, xref: int, smask: int) -> None:
    """Reduz a imagem (e sua máscara de transparência, se houver) e grava como JPEG RGB."""
    foto = pixmap_para_pil(pymupdf.Pixmap(documento, xref))
    foto.thumbnail((LADO_MAXIMO_PDF, LADO_MAXIMO_PDF), Image.LANCZOS)
    buffer = io.BytesIO()
    foto.save(buffer, "JPEG", quality=75, optimize=True, progressive=True)
    documento.update_stream(xref, buffer.getvalue(), compress=False)
    documento.xref_set_key(xref, "Filter", "/DCTDecode")
    espaco = "/DeviceGray" if foto.mode == "L" else "/DeviceRGB"
    definir_imagem(documento, xref, foto.width, foto.height, espaco)

    if smask:
        mascara = pixmap_para_pil(pymupdf.Pixmap(documento, smask)).convert("L")
        mascara = mascara.resize(foto.size, Image.LANCZOS)
        documento.update_stream(smask, mascara.tobytes(), compress=True)
        definir_imagem(documento, smask, foto.width, foto.height, "/DeviceGray")


def preparar_livreto() -> None:
    saida = DESTINO / "livreto"
    saida.mkdir(parents=True, exist_ok=True)
    alvo = saida / "alpha-livreto.pdf"
    documento = pymupdf.open(ORIGEM / "Alpha - Livreto.pdf")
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
            regravar_imagem_pdf(documento, xref, smask)
    documento.save(alvo, garbage=4, deflate=True, clean=True)
    documento.close()
    print(f"  Alpha - Livreto.pdf ({kb(ORIGEM / 'Alpha - Livreto.pdf')}) -> {alvo.name} ({kb(alvo)})")


if __name__ == "__main__":
    print("Fotos:")
    preparar_fotos()
    print("Modelos 3D:")
    preparar_modelos()
    print("Livreto:")
    preparar_livreto()
