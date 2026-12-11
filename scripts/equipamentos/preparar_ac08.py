"""Gera os arquivos públicos do equipamento AC08 Hidráulica Cabinada a partir dos materiais-fonte.

Entrada:  materiais/equipamentos/hidraulica cabinada/   (fora do git: PDF e fotos originais)
Saída:    public/equipamentos/ac08-hidraulica-cabinada/
            imagens/ac08-01.webp … ac08-06.webp
            livreto/ac08-livreto.pdf   (comprimido)

Este equipamento não tem modelo 3D nem realidade aumentada: a página é só de apresentação.

As fotos PNG avulsas vêm com cantos arredondados e borda branca embutidos; por isso
algumas imagens são tiradas direto do livreto (em resolução maior) e todas são
recortadas antes de virar WebP.

Uso (na raiz do projeto):  python scripts/equipamentos/preparar_ac08.py
Requer: Pillow, PyMuPDF (pymupdf).
"""

from __future__ import annotations

import pymupdf
from PIL import Image

from comum import RAIZ, comprimir_livreto, destino, kb

ORIGEM = RAIZ / "materiais" / "equipamentos" / "hidraulica cabinada"
DESTINO = destino("ac08-hidraulica-cabinada")
LIVRETO = ORIGEM / "AC08 -  revisão.pdf"  # com dois espaços

# Ordem da galeria. Cada item: (origem, recorte).
#   origem "pdf:<xref>"  -> imagem embutida no livreto (com máscara, se houver)
#   origem "<arquivo>"   -> PNG avulso da pasta
#   recorte              -> pixels removidos de cada lado (cantos arredondados/borda branca),
#                           ou "conteudo" para recortar até a área não transparente.
FOTOS: list[tuple[str, int | str]] = [
    ("pdf:72", 0),  # capa do livreto: cabina aberta em área externa (3291x3798)
    ("pdf:452", 64),  # p.7: cabina em ambiente residencial (= "(1).png", em resolução maior)
    ("AC08 Hidráulica Cabinada (3).png", 14),  # porta fechada em recepção
    ("pdf:107", 0),  # p.2: cabina aberta em acesso externo (= "(2).png", sem borda)
    ("AC08 Hidráulica Cabinada.png", 14),  # cabina junto a uma escada
    ("pdf:331", "conteudo"),  # p.4: render da estrutura (caixa de corrida), fundo transparente
]

FOLGA_RENDER = 0.06  # margem em volta do render, proporcional ao maior lado


def imagem_do_pdf(documento: pymupdf.Document, xref: int) -> Image.Image:
    smask = next(
        item[1] for pagina in documento for item in pagina.get_images(full=True) if item[0] == xref
    )
    pixmap = pymupdf.Pixmap(documento, xref)
    if smask:
        pixmap = pymupdf.Pixmap(pixmap, pymupdf.Pixmap(documento, smask))
    if pixmap.n - pixmap.alpha > 3:
        pixmap = pymupdf.Pixmap(pymupdf.csRGB, pixmap)
    modo = "RGBA" if pixmap.alpha else "RGB"
    return Image.frombytes(modo, (pixmap.width, pixmap.height), pixmap.samples)


def recortar(imagem: Image.Image, recorte: int | str) -> Image.Image:
    if recorte == "conteudo":
        caixa = imagem.getchannel("A").getbbox()
        assert caixa, "imagem sem conteúdo"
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
    if recorte:
        return imagem.crop((recorte, recorte, imagem.width - recorte, imagem.height - recorte))
    return imagem


def preparar_fotos() -> None:
    saida = DESTINO / "imagens"
    saida.mkdir(parents=True, exist_ok=True)
    documento = pymupdf.open(LIVRETO)
    for posicao, (fonte, recorte) in enumerate(FOTOS, start=1):
        if fonte.startswith("pdf:"):
            imagem = imagem_do_pdf(documento, int(fonte[4:]))
        else:
            imagem = Image.open(ORIGEM / fonte)
        imagem = recortar(imagem, recorte)
        # Só o render mantém a transparência (a galeria mostra o fundo claro atrás dele).
        if recorte != "conteudo":
            imagem = imagem.convert("RGB")
        alvo = saida / f"ac08-{posicao:02d}.webp"
        imagem.save(alvo, "WEBP", quality=82, method=6)
        print(f"  {fonte:36s} -> {alvo.name} ({imagem.width}x{imagem.height}, {kb(alvo)})")
    documento.close()


def main() -> None:
    print("Fotos:")
    preparar_fotos()
    print("Livreto:")
    comprimir_livreto(LIVRETO, DESTINO / "livreto" / "ac08-livreto.pdf")


if __name__ == "__main__":
    main()
