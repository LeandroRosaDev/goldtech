"""Gera os arquivos públicos do equipamento Omega a partir dos materiais-fonte.

Entrada:  materiais/equipamentos/omega/   (fora do git: PDF e visualizador originais)
Saída:    public/equipamentos/omega/
            imagens/omega-01.webp … omega-12.webp
            modelo/omega.glb            (sem o trilho, mais leve)
            modelo/omega-com-trilho.glb (com o trilho curvo)
            livreto/omega-livreto.pdf   (comprimido)

Os dois GLB mantêm a animação "Recolher e abrir (0=aberto, 2.4=fechado)".

Uso (na raiz do projeto):  python scripts/equipamentos/preparar_omega.py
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

ORIGEM = origem("omega")
DESTINO = destino("omega")

# Ordem da galeria. OMEGA.png é a capa (escolha do cliente).
FOTOS = [
    "OMEGA.png",
    *(f"OMEGA ({i}).png" for i in range(1, 7)),
    "om.png",
    *(f"om ({i}).png" for i in range(1, 5)),
]

# Cor inicial da carenagem no site ("Branco perolado"); o GLB começa nela.
MATERIAL_TINGIVEL = "Carenagem pintada"
COR_INICIAL = "#dddcd6"
NO_TRILHO = "Trilho"


def preparar_modelos() -> None:
    html = (ORIGEM / "OMEGA-visualizador-3D.html").read_text(encoding="utf-8")
    original = extrair_glb_base64(html, r'const encoded="([A-Za-z0-9+/=]+)"')
    gltf, binario = ler_glb(original)
    material(gltf, MATERIAL_TINGIVEL)["pbrMetallicRoughness"]["baseColorFactor"] = hex_para_linear(COR_INICIAL)
    views = separar_views(gltf, binario)

    saida = DESTINO / "modelo"
    saida.mkdir(parents=True, exist_ok=True)

    com_trilho = saida / "omega-com-trilho.glb"
    com_trilho.write_bytes(escrever_glb(copy.deepcopy(gltf), list(views)))

    sem_gltf, sem_views = remover_no(copy.deepcopy(gltf), list(views), NO_TRILHO)
    sem_trilho = saida / "omega.glb"
    sem_trilho.write_bytes(escrever_glb(sem_gltf, sem_views))

    # Confere os arquivos gerados.
    for arquivo, deve_ter_trilho in ((com_trilho, True), (sem_trilho, False)):
        relido, _ = ler_glb(arquivo.read_bytes())
        nomes = [n.get("name") for n in relido["nodes"]]
        assert (NO_TRILHO in nomes) == deve_ter_trilho
        animacao = relido["animations"][0]
        print(
            f"  {arquivo.name:22s} {kb(arquivo):>9s}  nós={len(nomes)}  "
            f"animação='{animacao['name']}' ({len(animacao['channels'])} canais)"
        )


if __name__ == "__main__":
    print("Fotos:")
    preparar_fotos([ORIGEM / "imagens" / nome for nome in FOTOS], DESTINO / "imagens", "omega")
    print("Modelos 3D:")
    preparar_modelos()
    print("Livreto:")
    comprimir_livreto(ORIGEM / "Omega - Livreto.pdf", DESTINO / "livreto" / "omega-livreto.pdf")
