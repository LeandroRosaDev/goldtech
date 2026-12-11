import type { Equipamento } from "@/types/site"

/** "a Alpha", "o Omega" (ou "A Alpha", "O Omega" no início da frase). */
export function comArtigo(
  equipamento: Pick<Equipamento, "nome" | "artigo">,
  { maiuscula = false }: { maiuscula?: boolean } = {},
) {
  const artigo = equipamento.artigo ?? "a"
  return `${maiuscula ? artigo.toUpperCase() : artigo} ${equipamento.nome}`
}

/** "do Omega" / "da Alpha". */
export function comPreposicaoDe(equipamento: Pick<Equipamento, "nome" | "artigo">) {
  return `d${equipamento.artigo ?? "a"} ${equipamento.nome}`
}
