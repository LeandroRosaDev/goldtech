"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { EquipamentoImagem } from "@/types/site"
import { cn } from "@/lib/utils"

const seta =
  "absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-[2px] bg-white/90 text-ink shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"

/** Galeria de fotos: imagem principal com setas, swipe e teclado, e miniaturas. */
export function Galeria({ imagens, nome }: { imagens: EquipamentoImagem[]; nome: string }) {
  const [indice, setIndice] = useState(0)
  const inicioToque = useRef<number | null>(null)
  const miniaturas = useRef<HTMLUListElement>(null)
  const total = imagens.length
  const atual = imagens[indice]
  // Só monta a foto atual e as vizinhas (pré-carga); as já vistas permanecem.
  const [montadas, setMontadas] = useState(() => new Set([0, 1 % total, (total - 1) % total]))

  function irPara(proximo: number) {
    const alvo = (proximo + total) % total
    setIndice(alvo)
    setMontadas((anteriores) => {
      const novas = new Set(anteriores)
      for (const vizinha of [alvo - 1, alvo, alvo + 1]) novas.add((vizinha + total) % total)
      return novas
    })
    const item = miniaturas.current?.children[alvo] as HTMLElement | undefined
    item?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" })
  }

  if (!atual) return null

  return (
    <section aria-roledescription="carrossel" aria-label={`Fotos do ${nome}`}>
      <div
        tabIndex={0}
        className="group relative aspect-[4/3] touch-pan-y overflow-hidden bg-mist outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault()
            irPara(indice - 1)
          }
          if (event.key === "ArrowRight") {
            event.preventDefault()
            irPara(indice + 1)
          }
        }}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") inicioToque.current = event.clientX
        }}
        onPointerUp={(event) => {
          if (inicioToque.current === null) return
          const deslocamento = event.clientX - inicioToque.current
          inicioToque.current = null
          if (Math.abs(deslocamento) > 40) irPara(indice + (deslocamento < 0 ? 1 : -1))
        }}
        onPointerCancel={() => {
          inicioToque.current = null
        }}
      >
        {imagens.map((imagem, posicao) =>
          montadas.has(posicao) ? (
          <Image
            key={imagem.src}
            src={imagem.src}
            alt={imagem.alt}
            fill
            sizes="(min-width: 1200px) 1120px, 100vw"
            quality={90}
            loading={posicao === 0 ? "eager" : undefined}
            fetchPriority={posicao === 0 ? "high" : undefined}
            aria-hidden={posicao !== indice}
            className={cn(
              imagem.ajuste === "conter" ? "object-contain" : "object-cover",
              "transition-opacity duration-300 motion-reduce:transition-none",
              posicao === indice ? "opacity-100" : "opacity-0",
            )}
          />
          ) : null,
        )}

        {total > 1 ? (
          <>
            <button
              type="button"
              aria-label="Foto anterior"
              className={cn(seta, "left-3")}
              onClick={() => irPara(indice - 1)}
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Próxima foto"
              className={cn(seta, "right-3")}
              onClick={() => irPara(indice + 1)}
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
            <p
              aria-live="polite"
              className="absolute bottom-3 left-3 bg-white/90 px-2.5 py-1 text-xs text-ink tabular-nums"
            >
              {indice + 1} / {total}
            </p>
          </>
        ) : null}
      </div>

      {total > 1 ? (
        <ul ref={miniaturas} className="mt-3 flex gap-2 overflow-x-auto pb-2">
          {imagens.map((imagem, posicao) => (
            <li key={imagem.src} className="shrink-0">
              <button
                type="button"
                aria-label={`Ver foto ${posicao + 1}: ${imagem.alt}`}
                aria-current={posicao === indice}
                onClick={() => irPara(posicao)}
                className={cn(
                  "relative block aspect-[4/3] w-20 overflow-hidden border-2 transition-[border-color,opacity] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:w-24",
                  posicao === indice ? "border-ink" : "border-transparent opacity-70 hover:opacity-100",
                )}
              >
                <Image
                  src={imagem.src}
                  alt=""
                  fill
                  sizes="96px"
                  className={imagem.ajuste === "conter" ? "bg-mist object-contain" : "object-cover"}
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
