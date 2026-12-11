"""Gera os arquivos públicos do equipamento Stratos a partir dos materiais-fonte.

Entrada:  materiais/equipamentos/stratos/   (fora do git: PDF e visualizador originais)
Saída:    public/equipamentos/stratos/
            imagens/stratos-01.webp … stratos-09.webp
            modelo/stratos.glb            (sem o trilho, mais leve)
            modelo/stratos-com-trilho.glb (com o trilho curvo)
            livreto/stratos-livreto.pdf   (comprimido)

O visualizador original se chama "WHEEL-visualizador-3D (2).html" (o título interno
diz OMEGA, mas o GLB é outro: gerador "WHEEL visual concept", com rampa frontal).
Os dois GLB mantêm a animação "Abertura e recolhimento" (0 = aberto, 2,4 s = recolhido).

Uso (na raiz do projeto):  python scripts/equipamentos/preparar_stratos.py
Requer: Pillow, PyMuPDF (pymupdf).
"""

from __future__ import annotations

import copy

from comum import (
    comprimir_livreto,
    destino,
    escrever_glb,
    extrair_glb_base64,
    hex_para_linear,
    kb,
    ler_glb,
    material,
    origem,
    preparar_fotos,
    remover_no,
    separar_views,
)

ORIGEM = origem("stratos")
DESTINO = destino("stratos")

# Ordem da galeria. STRATOS.png (usuária em cadeira de rodas na sala) é a capa.
FOTOS = [
    "STRATOS.png",
    "STRATOS (2).png",
    "st (2).png",
    "st (4).png",
    "st (5).png",
    "st (1).png",
    "st (3).png",
    "st.png",
    "st (6).png",
]

# Cor inicial da carenagem no site ("Branco perolado"); o GLB começa nela.
MATERIAL_TINGIVEL = "Carenagem pintada"
COR_INICIAL = "#dddcd6"
NO_TRILHO = "Trilho"


def preparar_modelos() -> None:
    html = (ORIGEM / "WHEEL-visualizador-3D (2).html").read_text(encoding="utf-8")
    original = extrair_glb_base64(html, r"const encoded=`([A-Za-z0-9+/=]+)`")
    gltf, binario = ler_glb(original)
    material(gltf, MATERIAL_TINGIVEL)["pbrMetallicRoughness"]["baseColorFactor"] = hex_para_linear(COR_INICIAL)
    views = separar_views(gltf, binario)

    saida = DESTINO / "modelo"
    saida.mkdir(parents=True, exist_ok=True)

    com_trilho = saida / "stratos-com-trilho.glb"
    com_trilho.write_bytes(escrever_glb(copy.deepcopy(gltf), list(views)))

    sem_gltf, sem_views = remover_no(copy.deepcopy(gltf), list(views), NO_TRILHO)
    sem_trilho = saida / "stratos.glb"
    sem_trilho.write_bytes(escrever_glb(sem_gltf, sem_views))

    # Confere os arquivos gerados.
    for arquivo, deve_ter_trilho in ((com_trilho, True), (sem_trilho, False)):
        relido, _ = ler_glb(arquivo.read_bytes())
        nomes = [n.get("name") for n in relido["nodes"]]
        assert (NO_TRILHO in nomes) == deve_ter_trilho
        animacao = relido["animations"][0]
        print(
            f"  {arquivo.name:24s} {kb(arquivo):>9s}  nós={len(nomes)}  "
            f"animação='{animacao['name']}' ({len(animacao['channels'])} canais)"
        )


if __name__ == "__main__":
    print("Fotos:")
    preparar_fotos([ORIGEM / "imagens" / nome for nome in FOTOS], DESTINO / "imagens", "stratos")
    print("Modelos 3D:")
    preparar_modelos()
    print("Livreto:")
    comprimir_livreto(ORIGEM / "Stratos - Livreto  .pdf", DESTINO / "livreto" / "stratos-livreto.pdf")
