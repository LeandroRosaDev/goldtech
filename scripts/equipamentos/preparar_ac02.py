"""Gera os arquivos públicos da Plataforma AC02 a partir dos materiais-fonte.

Entrada:  materiais/equipamentos/AC02 LÂMINA TÉCNICA/   (fora do git)
            AC02 - Livreto.pdf, AC02-visualizador-3D.html, imagens/*.png
Saída:    public/equipamentos/ac02/
            imagens/ac02-01.webp … ac02-08.webp
            modelo/ac02.glb                (só o equipamento)
            modelo/ac02-com-entorno.glb    (com piso, escada e parede ilustrativos)
            livreto/ac02-livreto.pdf       (comprimido)

O livreto é a "lâmina técnica e comercial": uma página só no site atende as duas.

Fotos: as PNG avulsas e as do livreto vêm com cantos arredondados (transparentes).
Quando o livreto tem a mesma foto em resolução maior, ela é usada; os cantos são
recortados até a área totalmente opaca.

Modelo: o GLB vem embutido no visualizador original (mesmo conteúdo do gerar_modelo.py
da pasta). As cores dos materiais foram escritas em sRGB (o visualizador original as usa
direto na tela); o glTF as lê como lineares, então são convertidas para aparecerem iguais.

Uso (na raiz do projeto):  python scripts/equipamentos/preparar_ac02.py
Requer: Pillow, PyMuPDF (pymupdf).
"""

from __future__ import annotations

import pymupdf
from PIL import Image

from comum import (
    RAIZ,
    comprimir_livreto,
    destino,
    escrever_glb,
    extrair_glb_base64,
    hex_para_linear,
    kb,
    ler_glb,
    material,
    remover_no,
    separar_views,
)

ORIGEM = RAIZ / "materiais" / "equipamentos" / "AC02 LÂMINA TÉCNICA"
DESTINO = destino("ac02")
LIVRETO = ORIGEM / "AC02 - Livreto.pdf"
VISUALIZADOR = ORIGEM / "AC02-visualizador-3D.html"

# Ordem da galeria. Cada item: (origem, tratamento).
#   origem "pdf:<xref>[:<smask>]" -> imagem embutida no livreto
#   origem "<arquivo>"            -> PNG avulso de imagens/
#   tratamento "cantos"   -> recorta os cantos arredondados
#              "render"   -> mantém a transparência, recortada até o conteúdo
#              None       -> usa a imagem inteira
FOTOS: list[tuple[str, str | None]] = [
    ("pdf:103", None),  # capa do livreto: portinhola fechada junto à escada (2400x2400)
    ("pdf:275:276", "cantos"),  # p.6: plataforma no pavimento superior (= "AC02 .png")
    ("pdf:229:230", "cantos"),  # p.5: portinhola de vidro em área externa (= "AC02  (1).png")
    ("AC02  (2).png", "cantos"),  # fachada industrial com escada amarela
    ("AC02  (3).png", "cantos"),  # portinholas em chapa de aço, entrada e saída opostas
    ("pdf:128", None),  # p.2: panorâmica com escada de cerâmica
    ("pdf:166", None),  # p.3: panorâmica com jardim
    ("pdf:430:431", "render"),  # p.8: render da estrutura, fundo transparente
]

# "AC02  (3).png" traz uma legenda escrita na faixa de baixo: corta essa faixa.
CORTE_LEGENDA = {"AC02  (3).png": 26}
LADO_MAXIMO = 2400
FOLGA_RENDER = 0.06

COR_INICIAL = "#dddcd6"  # Branco perolado (primeira cor do site)
MATERIAL_TINGIVEL = "Carenagem pintada"
NOME_ANIMACAO = "Ciclo AC02 - inferior, subida, superior"


# ---------------------------------------------------------------- fotos
def imagem_do_pdf(documento: pymupdf.Document, xref: int, smask: int = 0) -> Image.Image:
    pixmap = pymupdf.Pixmap(documento, xref)
    if smask:
        pixmap = pymupdf.Pixmap(pixmap, pymupdf.Pixmap(documento, smask))
    if pixmap.n - pixmap.alpha > 3:
        pixmap = pymupdf.Pixmap(pymupdf.csRGB, pixmap)
    modo = "RGBA" if pixmap.alpha else "RGB"
    return Image.frombytes(modo, (pixmap.width, pixmap.height), pixmap.samples)


def recortar_cantos(imagem: Image.Image) -> Image.Image:
    """Recorta os cantos arredondados: anda na diagonal de cada canto até achar foto
    (pixel opaco e não branco; algumas PNG têm os cantos transparentes, outras brancos)."""
    largura, altura = imagem.size

    def canto(x: int, y: int) -> bool:
        r, g, b, a = imagem.getpixel((x, y))
        return a < 255 or min(r, g, b) >= 245

    margem = 0
    for x0, y0, dx, dy in ((0, 0, 1, 1), (largura - 1, 0, -1, 1), (0, altura - 1, 1, -1), (largura - 1, altura - 1, -1, -1)):
        k = 0
        while canto(x0 + dx * k, y0 + dy * k):
            k += 1
        margem = max(margem, k)
    margem += 2  # antisserrilhado da borda
    return imagem.crop((margem, margem, largura - margem, altura - margem))


def recortar_render(imagem: Image.Image) -> Image.Image:
    caixa = imagem.getchannel("A").getbbox()
    assert caixa, "render sem conteúdo"
    esquerda, topo, direita, base = caixa
    folga = int(max(direita - esquerda, base - topo) * FOLGA_RENDER)
    return imagem.crop(
        (
            max(esquerda - folga, 0),
            max(topo - folga, 0),
            min(direita + folga, imagem.width),
            min(base + folga, imagem.height),
        )
    )


def preparar_fotos() -> None:
    saida = DESTINO / "imagens"
    saida.mkdir(parents=True, exist_ok=True)
    documento = pymupdf.open(LIVRETO)
    for posicao, (fonte, tratamento) in enumerate(FOTOS, start=1):
        if fonte.startswith("pdf:"):
            partes = [int(p) for p in fonte[4:].split(":")]
            imagem = imagem_do_pdf(documento, *partes)
        else:
            imagem = Image.open(ORIGEM / "imagens" / fonte).convert("RGBA")
            if fonte in CORTE_LEGENDA:
                imagem = imagem.crop((0, 0, imagem.width, imagem.height - CORTE_LEGENDA[fonte]))
        if tratamento == "cantos":
            imagem = recortar_cantos(imagem)
        elif tratamento == "render":
            imagem = recortar_render(imagem)
        if tratamento != "render":
            imagem = imagem.convert("RGB")
        imagem.thumbnail((LADO_MAXIMO, LADO_MAXIMO), Image.Resampling.LANCZOS)
        alvo = saida / f"ac02-{posicao:02d}.webp"
        imagem.save(alvo, "WEBP", quality=82, method=6)
        print(f"  {fonte:16s} -> {alvo.name} ({imagem.width}x{imagem.height}, {kb(alvo)})")
    documento.close()


# ---------------------------------------------------------------- modelo
def srgb_float_para_linear(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def preparar_modelos() -> None:
    saida = DESTINO / "modelo"
    saida.mkdir(parents=True, exist_ok=True)
    html = VISUALIZADOR.read_text(encoding="utf-8")
    dados = extrair_glb_base64(html, r"const encoded=`([A-Za-z0-9+/=]+)`")

    for com_entorno, nome in ((True, "ac02-com-entorno.glb"), (False, "ac02.glb")):
        gltf, binario = ler_glb(dados)
        views = separar_views(gltf, binario)
        assert [a["name"] for a in gltf["animations"]] == [NOME_ANIMACAO]
        for mat in gltf["materials"]:
            fator = mat["pbrMetallicRoughness"]["baseColorFactor"]
            fator[:3] = [round(srgb_float_para_linear(c), 6) for c in fator[:3]]
        material(gltf, MATERIAL_TINGIVEL)["pbrMetallicRoughness"]["baseColorFactor"] = hex_para_linear(COR_INICIAL)
        if not com_entorno:
            gltf, views = remover_no(gltf, views, "Entorno")
        nomes = {n["name"] for n in gltf["nodes"]}
        assert ("Entorno" in nomes) == com_entorno
        assert len(gltf["animations"][0]["channels"]) == 5
        gltf["asset"]["generator"] = "AC02 Goldtech (preparar_ac02.py)"
        alvo = saida / nome
        alvo.write_bytes(escrever_glb(gltf, views))
        print(f"  {nome} ({kb(alvo)})")


def main() -> None:
    print("Fotos:")
    preparar_fotos()
    print("Modelos 3D:")
    preparar_modelos()
    print("Livreto:")
    comprimir_livreto(LIVRETO, DESTINO / "livreto" / "ac02-livreto.pdf")


if __name__ == "__main__":
    main()
