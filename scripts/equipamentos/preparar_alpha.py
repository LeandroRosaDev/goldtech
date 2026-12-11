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

import io

from PIL import Image

from comum import (
    comprimir_livreto,
    destino,
    escrever_glb,
    extrair_glb_base64,
    kb,
    ler_glb,
    origem,
    preparar_fotos,
    separar_views,
    srgb_para_linear,
)

ORIGEM = origem("alpha")
DESTINO = destino("alpha")

# Ordem da galeria: índice do arquivo original "ALPHA (n).png" (0 = "ALPHA.png").
ORDEM_FOTOS = list(range(13))

# Cor padrão do estofado no visualizador original (sRGB 0-255).
BEGE = (205, 184, 146)
PREFIXO_ESTOFADO = "Estofamento"


def neutralizar_estofado(dados: bytes) -> tuple[bytes, dict]:
    """Troca a textura bege do estofado por uma neutra (luminância) e passa o bege
    para o baseColorFactor. Assim a cor pode ser trocada pelo site e na RA."""
    gltf, binario = ler_glb(dados)
    views = separar_views(gltf, binario)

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
        glb, gltf = neutralizar_estofado(extrair_glb_base64(html, chave + r":'([A-Za-z0-9+/=]+)'"))
        alvo = saida / nome
        alvo.write_bytes(glb)
        # Confere que o arquivo gerado é lido de volta.
        relido, _ = ler_glb(glb)
        assert len(relido["materials"]) == len(gltf["materials"])
        print(f"  {chave:5s} -> {nome} ({len(relido['materials'])} materiais, {kb(alvo)})")


if __name__ == "__main__":
    print("Fotos:")
    preparar_fotos(
        [ORIGEM / "imagens" / ("ALPHA.png" if i == 0 else f"ALPHA ({i}).png") for i in ORDEM_FOTOS],
        DESTINO / "imagens",
        "alpha",
    )
    print("Modelos 3D:")
    preparar_modelos()
    print("Livreto:")
    comprimir_livreto(ORIGEM / "Alpha - Livreto.pdf", DESTINO / "livreto" / "alpha-livreto.pdf")
