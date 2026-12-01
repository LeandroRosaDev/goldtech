import type { Metadata } from "next"
import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { encontrarEquipamento, equipamentos } from "@/content/site"
import { PageBody, PageIntro, PageMain } from "@/components/pages/SimplePage"
import { MediaPanel } from "@/components/media/MediaPanel"
import { ButtonLink } from "@/components/ui/button-link"

// Página individual de equipamento na raiz: /alpha, /omega...
// Pastas estáticas (/sobre, /contato, /catalogo...) têm prioridade sobre esta rota.
type Params = { slug: string }

// Só os slugs de generateStaticParams existem; qualquer outro é 404 sem renderizar.
// Importante: sem isso, /Sobre seria renderizado sob demanda e, em disco que não
// diferencia maiúsculas (Windows), o cache sobrescreveria o sobre.html real.
// Variações de maiúsculas (/Alpha) são redirecionadas antes, em src/proxy.ts.
export const dynamicParams = false

export function generateStaticParams() {
  return equipamentos.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const equipamento = encontrarEquipamento(slug)
  if (!equipamento) return { title: "Página não encontrada" }
  return {
    title: equipamento.nome,
    description: equipamento.resumo,
    robots: { index: false, follow: false },
  }
}

export default async function EquipamentoPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const equipamento = encontrarEquipamento(slug)
  if (!equipamento) notFound()
  if (equipamento.slug !== slug) redirect(`/${equipamento.slug}`)

  const outros = equipamentos.filter((item) => item.slug !== equipamento.slug)

  return (
    <PageMain>
      <PageBody>
        <PageIntro eyebrow="Equipamento" title={equipamento.nome} summary={equipamento.resumo} />
        <MediaPanel
          alt=""
          label={equipamento.nome}
          dimensao="1600 × 1000 px"
          className="mt-10 aspect-[16/9]"
        />
        <p className="mt-8 max-w-[40rem] text-base leading-[26px] text-quiet">
          Em breve, esta página trará as especificações técnicas, opcionais e fotos do{" "}
          {equipamento.nome}. Enquanto isso, fale com a nossa equipe para receber todas as
          informações.
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
          <ButtonLink href="/#contato">Solicitar orçamento</ButtonLink>
          <ButtonLink href="/catalogo" variant="outline-dark">
            Voltar ao catálogo
          </ButtonLink>
        </div>
        <div className="mt-16 border-t border-ink/10 pt-8">
          <h2 className="text-xs tracking-[0.14em] text-ink uppercase">Outros equipamentos</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {outros.map((item) => (
              <li key={item.slug}>
                <Link href={`/${item.slug}`} className="text-base text-ink">
                  {item.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </PageBody>
    </PageMain>
  )
}
