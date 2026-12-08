import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { equipamentos } from "@/content/site"
import { PageBody, PageIntro, PageMain } from "@/components/pages/SimplePage"

// Catálogo ainda oculto: fora do menu e fora dos buscadores até o lançamento.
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
        <ul className="mt-12 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 min-[1200px]:grid-cols-3">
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
                      sizes="(min-width: 1200px) 373px, (min-width: 640px) 50vw, 100vw"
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
        </ul>
      </PageBody>
    </PageMain>
  )
}
