"""Gera os arquivos públicos do equipamento Essential a partir dos materiais-fonte.

Entrada:  materiais/equipamentos/essential/   (fora do git: PDF, GLBs e visualizador originais)
Saída:    public/equipamentos/essential/
            imagens/essential-01.webp … essential-06.webp
            modelo/essential.glb            (sem o trilho)
            modelo/essential-com-trilho.glb (com o trilho)
            livreto/essential-livreto.pdf   (comprimido)

Os GLBs já vêm prontos (chairlift.glb e chairlift-com-trilho.glb, com a animação
"Abrir e recolher"); aqui só se ajusta a cor inicial do estofado.

Uso (na raiz do projeto):  python scripts/equipamentos/preparar_essential.py
Requer: Pillow, PyMuPDF (pymupdf).
"""

from __future__ import annotations

from comum import (
    comprimir_livreto,
    destino,
    escrever_glb,
    hex_para_linear,
    kb,
    ler_glb,
    material,
    origem,
    preparar_fotos,
    separar_views,
)

ORIGEM = origem("essential")
DESTINO = destino("essential")

# Ordem da galeria. ess (1) é a capa (escolha do cliente); aberta e recolhida em sequência.
FOTOS = ["ess (1).png", "ess.png", "ess (4).png", "ess (5).png", "ess (6).png", "ess (3).png"]

# Cor inicial do estofado no site ("Bege"); o GLB começa nela.
MATERIAL_TINGIVEL = "Estofado bege"
COR_INICIAL = "#dbcbb3"
ANIMACAO = "Abrir e recolher"
NO_TRILHO = "Rail"


def preparar_modelos() -> None:
    saida = DESTINO / "modelo"
    saida.mkdir(parents=True, exist_ok=True)
    for original, nome, deve_ter_trilho in (
        ("chairlift.glb", "essential.glb", False),
        ("chairlift-com-trilho.glb", "essential-com-trilho.glb", True),
    ):
        gltf, binario = ler_glb((ORIGEM / original).read_bytes())
        material(gltf, MATERIAL_TINGIVEL)["pbrMetallicRoughness"]["baseColorFactor"] = hex_para_linear(COR_INICIAL)
        alvo = saida / nome
        alvo.write_bytes(escrever_glb(gltf, separar_views(gltf, binario)))

        # Confere o arquivo gerado.
        relido, _ = ler_glb(alvo.read_bytes())
        nomes = [n.get("name") for n in relido["nodes"]]
        assert (NO_TRILHO in nomes) == deve_ter_trilho
        animacao = relido["animations"][0]
        assert animacao["name"] == ANIMACAO
        print(
            f"  {original:25s} -> {nome:26s} {kb(alvo):>7s}  nós={len(nomes)}  "
            f"animação='{animacao['name']}' ({len(animacao['channels'])} canais)"
        )


if __name__ == "__main__":
    print("Fotos:")
    preparar_fotos([ORIGEM / "imagens" / nome for nome in FOTOS], DESTINO / "imagens", "essential")
    print("Modelos 3D:")
    preparar_modelos()
    print("Livreto:")
    comprimir_livreto(ORIGEM / "Essential - Livreto.pdf", DESTINO / "livreto" / "essential-livreto.pdf")
