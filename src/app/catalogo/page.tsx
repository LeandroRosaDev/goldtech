import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { encontrarEquipamento, equipamentos, guiaEquipamentos } from "@/content/site"
import { PageBody, PageIntro, PageMain } from "@/components/pages/SimplePage"
import { ButtonLink } from "@/components/ui/button-link"
import { cn } from "@/lib/utils"

// Já está no menu, mas continua fora dos buscadores (robots) até o lançamento.
export const metadata: Metadata = {
  title: "Catálogo de equipamentos",
  description: "Conheça os equipamentos disponibilizados pela Goldtech.",
  robots: { index: false, follow: false },
}

export default function CatalogoPage() {
  return (
    <PageMain>
      <PageBody>
        <PageIntro
          eyebrow="Equipamentos"
          title="Catálogo"
          summary="Conheça os equipamentos disponibilizados pela Goldtech."
        />
        <ul className="mt-12 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2">
          {equipamentos.map((item, index) => (
            <li key={item.slug} className="bg-white">
              <Link
                href={`/${item.slug}`}
                className="group flex h-full flex-col p-8 transition-colors hover:bg-mist"
              >
                {item.imagens?.[0] ? (
                  <div className="relative -mx-8 -mt-8 mb-8 aspect-[4/3] overflow-hidden bg-mist">
                    <Image
                      src={item.imagens[0].src}
                      alt=""
                      fill
                      // Precisa acompanhar o grid: 2 colunas de ~527px a partir de 1120px.
                      sizes="(min-width: 1120px) 528px, (min-width: 640px) 50vw, 100vw"
                      quality={90}
                      loading={index < 2 ? "eager" : undefined}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                ) : null}
                <span className="text-xs tracking-[0.14em] text-quiet uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-6 text-xl font-medium text-ink">{item.nome}</h2>
                {item.categoria ? <p className="mt-1 text-sm text-ink">{item.categoria}</p> : null}
                <p className="mt-3 text-sm leading-[22px] text-quiet">{item.resumo}</p>
                <span className="mt-auto pt-8 text-sm text-ink underline-offset-4 group-hover:underline">
                  Ver equipamento
                </span>
              </Link>
            </li>
          ))}
          <GuiaDeEscolha larguraTotal={equipamentos.length % 2 === 0} />
        </ul>
      </PageBody>
    </PageMain>
  )
}

/**
 * Fecha o grid de duas colunas: com número ímpar de equipamentos ocupa a vaga que
 * ficaria vazia; com número par vira uma faixa de ponta a ponta.
 */
function GuiaDeEscolha({ larguraTotal }: { larguraTotal: boolean }) {
  return (
    <li className={cn("flex flex-col bg-graphite p-8 text-inverse", larguraTotal && "sm:col-span-2")}>
      <span className="text-xs tracking-[0.14em] text-gold uppercase">Guia rápido</span>
      <h2 className="mt-6 text-[28px] leading-[34px] font-medium tracking-tight">
        Qual é o ideal para o seu espaço?
      </h2>
      <p className="mt-3 text-sm leading-[22px] text-inverse/70">
        Comece pelo local da instalação e veja os equipamentos indicados.
      </p>
      <dl className="my-8 border-t border-white/15">
        {guiaEquipamentos.map(({ situacao, slugs }) => (
          <div key={situacao} className="border-b border-white/15 py-3.5">
            <dt className="text-sm text-inverse/70">{situacao}</dt>
            <dd className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
              {slugs.map((slug) => {
                const item = encontrarEquipamento(slug)
                return item ? (
                  <Link
                    key={slug}
                    href={`/${item.slug}`}
                    className="text-base font-medium text-inverse underline decoration-white/25 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
                  >
                    {item.nome}
                  </Link>
                ) : null
              })}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto">
        <p className="text-sm leading-[22px] text-inverse/70">
          Ainda em dúvida? Nossa equipe avalia o local e indica a melhor solução.
        </p>
        <ButtonLink href="/#contato" className="mt-5 bg-white text-ink hover:bg-white/90">
          Falar com a equipe
        </ButtonLink>
      </div>
    </li>
  )
}
