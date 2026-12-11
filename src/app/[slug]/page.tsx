import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { Check } from "lucide-react"
import { encontrarEquipamento, equipamentos, siteConfig } from "@/content/site"
import type { Equipamento } from "@/types/site"
import { PageBody, PageIntro, PageMain } from "@/components/pages/SimplePage"
import { Container, Eyebrow, SectionTitle, sectionPad } from "@/components/layout/primitives"
import { MediaPanel } from "@/components/media/MediaPanel"
import { Reveal } from "@/components/motion/Reveal"
import { ButtonLink } from "@/components/ui/button-link"
import { Galeria } from "@/components/equipamentos/Galeria"
import { Visualizador3D } from "@/components/equipamentos/Visualizador3D"
import { comArtigo } from "@/lib/equipamentos"
import { cn } from "@/lib/utils"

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
  const capa = equipamento.imagens?.[0]
  return {
    title: equipamento.categoria ? `${equipamento.nome} — ${equipamento.categoria}` : equipamento.nome,
    description: equipamento.resumo,
    robots: { index: false, follow: false },
    openGraph: capa
      ? { images: [{ url: new URL(capa.src, siteConfig.url).toString(), alt: capa.alt }] }
      : undefined,
  }
}

export default async function EquipamentoPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const equipamento = encontrarEquipamento(slug)
  if (!equipamento) notFound()
  if (equipamento.slug !== slug) redirect(`/${equipamento.slug}`)

  const outros = equipamentos.filter((item) => item.slug !== equipamento.slug)
  const completo = Boolean(equipamento.imagens?.length || equipamento.modelo3d)

  return (
    <PageMain>
      {completo ? (
        <PaginaCompleta equipamento={equipamento} />
      ) : (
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
        </PageBody>
      )}

      <Container className="pb-16 md:pb-20 min-[1200px]:pb-[120px]">
        <div className="border-t border-ink/10 pt-8">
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
      </Container>
    </PageMain>
  )
}

/** Rótulo pequeno + título grande, padrão das seções do site. */
function Cabecalho({ rotulo, titulo, inverse = false }: { rotulo: string; titulo: string; inverse?: boolean }) {
  return (
    <header className="max-w-[760px]">
      <Eyebrow className={inverse ? "text-inverse/70" : "text-quiet"}>{rotulo}</Eyebrow>
      <SectionTitle inverse={inverse} className="mt-4">
        {titulo}
      </SectionTitle>
    </header>
  )
}

function PaginaCompleta({ equipamento }: { equipamento: Equipamento }) {
  const {
    nome,
    segmento,
    categoria,
    resumo,
    imagens,
    apresentacao,
    linhas,
    modelo3d,
    motivos,
    funcoes,
    funcoesRotulo,
    funcoesTitulo,
    especificacoes,
    opcionais,
    artigo,
    trilhos,
    versaoExterna,
    livreto,
    slug,
  } = equipamento
  const nomeComArtigo = comArtigo(equipamento)

  return (
    <>
      {/* Abertura: texto e chamadas à esquerda, fotos à direita */}
      <Container className={sectionPad}>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 min-[1200px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[1200px]:items-center min-[1200px]:gap-16">
          <div>
            <Eyebrow className="text-quiet">{segmento ?? "Equipamento"}</Eyebrow>
            <h1 className="mt-4 text-[44px] leading-[48px] font-medium tracking-tight text-ink min-[1200px]:text-[64px] min-[1200px]:leading-[68px]">
              {nome}
            </h1>
            {categoria ? <p className="mt-3 text-lg text-ink min-[1200px]:text-xl">{categoria}</p> : null}
            <p className="mt-6 max-w-[34rem] text-base leading-[26px] text-quiet">{resumo}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/#contato">Solicitar orçamento</ButtonLink>
              {modelo3d ? (
                <ButtonLink href="#visualizador-3d" variant="outline-dark">
                  Ver em 3D
                </ButtonLink>
              ) : null}
              {modelo3d ? (
                <ButtonLink href="#visualizador-3d" variant="outline-dark">
                  Ver no seu ambiente
                </ButtonLink>
              ) : null}
              {livreto ? (
                <ButtonLink href={livreto} download variant="outline-dark">
                  Baixar livreto (PDF)
                </ButtonLink>
              ) : null}
            </div>
          </div>
          {imagens?.length ? <Galeria imagens={imagens} nome={nome} /> : null}
        </div>
      </Container>

      {/* Apresentação e linhas de acabamento */}
      {apresentacao || linhas?.length ? (
        <section className="bg-mist">
          <Container className={sectionPad}>
            <Reveal>
              {apresentacao ? (
                <div className="grid gap-8 min-[1200px]:grid-cols-2 min-[1200px]:gap-16">
                  <Cabecalho rotulo={nome} titulo={apresentacao.titulo} />
                  <div className="space-y-4 text-base leading-[26px] text-quiet">
                    {apresentacao.paragrafos.map((paragrafo) => (
                      <p key={paragrafo}>{paragrafo}</p>
                    ))}
                  </div>
                </div>
              ) : null}
              {linhas?.length ? (
                <ul className="mt-14 grid gap-px border border-ink/10 bg-ink/10 md:grid-cols-3">
                  {linhas.map((linha) => (
                    <li key={linha.nome} className="bg-white p-8">
                      <h3 className="text-xl font-medium text-ink">{linha.nome}</h3>
                      {linha.subtitulo ? (
                        <p className="mt-1 text-sm text-quiet">{linha.subtitulo}</p>
                      ) : null}
                      {linha.descricao ? (
                        <p className="mt-6 text-sm leading-[22px] text-quiet">{linha.descricao}</p>
                      ) : null}
                      {linha.itens?.length ? (
                        <dl className="mt-6 space-y-5">
                          {linha.itens.map((item) => (
                            <div key={item.titulo}>
                              <dt className="text-xs tracking-[0.14em] text-ink uppercase">{item.titulo}</dt>
                              <dd className="mt-1.5 text-sm leading-[22px] text-quiet">{item.texto}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* Visualizador 3D */}
      {modelo3d ? (
        <section id="visualizador-3d" className="bg-white">
          <Container className={sectionPad}>
            <Cabecalho rotulo="Visualização 3D" titulo={`Explore ${nomeComArtigo} de todos os ângulos.`} />
            <div className="mt-10">
              <Visualizador3D
                modelo={modelo3d}
                nome={nome}
                artigo={artigo}
                slug={slug}
                urlSite={siteConfig.url}
              />
            </div>
          </Container>
        </section>
      ) : null}

      {/* Motivos */}
      {motivos?.length ? (
        <section className="bg-mist">
          <Container className={sectionPad}>
            <Reveal>
              <Cabecalho rotulo={`${motivos.length} motivos`} titulo={`Por que escolher ${nomeComArtigo}.`} />
              <ol className="mt-12 grid gap-px border border-ink/10 bg-ink/10 md:grid-cols-2">
                {motivos.map((motivo, posicao) => (
                  <li key={motivo.titulo} className="bg-white p-8 min-[1200px]:p-10">
                    <span className="text-xs tracking-[0.14em] text-quiet tabular-nums">
                      {String(posicao + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 text-xl font-medium text-ink">{motivo.titulo}</h3>
                    <div className="mt-4 space-y-3 text-sm leading-[22px] text-quiet">
                      {motivo.paragrafos.map((paragrafo) => (
                        <p key={paragrafo}>{paragrafo}</p>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* Funções e especificações técnicas */}
      {funcoes?.length || especificacoes?.length ? (
        <section className="bg-graphite text-inverse">
          <Container className={sectionPad}>
            <Reveal>
              <div className="grid gap-14 min-[1200px]:grid-cols-2 min-[1200px]:gap-16">
                {funcoes?.length ? (
                  <div>
                    <Cabecalho
                      rotulo={funcoesRotulo ?? "Funções"}
                      titulo={funcoesTitulo ?? "Todos os detalhes essenciais."}
                      inverse
                    />
                    <ul className="mt-10 space-y-4">
                      {funcoes.map((funcao) => (
                        <li key={funcao} className="flex gap-3 text-sm leading-[22px] text-inverse/80">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
                          <span>{funcao}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {especificacoes?.length ? (
                  // Sem funções, título e tabela ocupam as duas colunas (contents).
                  <div className={funcoes?.length ? undefined : "contents"}>
                    <Cabecalho rotulo="Especificações técnicas" titulo="Ficha técnica." inverse />
                    <dl
                      className={cn(
                        "mt-10 border-t border-white/15",
                        !funcoes?.length && "min-[1200px]:mt-0",
                      )}
                    >
                      {especificacoes.map((item) => (
                        <div
                          key={item.rotulo}
                          className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 border-b border-white/15 py-3.5 text-sm"
                        >
                          <dt className="text-inverse/60">{item.rotulo}</dt>
                          <dd className="text-inverse">{item.valor}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ) : null}
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* Opcionais */}
      {opcionais?.length ? (
        <section className="bg-white">
          <Container className={sectionPad}>
            <Reveal>
              <Cabecalho rotulo="Opcionais" titulo={`Configure ${nomeComArtigo} para o seu espaço.`} />
              <ul className="mt-12 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 min-[1200px]:grid-cols-4">
                {opcionais.map((opcional, posicao) => (
                  <li key={opcional} className="bg-white p-6">
                    <span className="text-xs text-quiet tabular-nums">{String(posicao + 1).padStart(2, "0")}</span>
                    <p className="mt-3 text-sm leading-[22px] text-ink">{opcional}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* Sistema de trilhos */}
      {trilhos ? (
        <section className="bg-white">
          <Container className={sectionPad}>
            <Reveal>
              <div className="grid gap-8 min-[1200px]:grid-cols-2 min-[1200px]:gap-16">
                <Cabecalho rotulo="Trilhos" titulo={trilhos.titulo} />
                <p className="text-base leading-[26px] text-quiet min-[1200px]:pt-10">{trilhos.texto}</p>
              </div>

              <h3 className="mt-14 text-xs tracking-[0.14em] text-ink uppercase">Opções de fixação</h3>
              <ul className="mt-4 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 min-[1200px]:grid-cols-4">
                {trilhos.fixacoes.map((fixacao, posicao) => (
                  <li key={fixacao} className="bg-white p-6">
                    <span className="text-xs text-quiet tabular-nums">{String(posicao + 1).padStart(2, "0")}</span>
                    <p className="mt-3 text-sm leading-[22px] text-ink">{fixacao}</p>
                  </li>
                ))}
              </ul>

              <h3 className="mt-14 text-xs tracking-[0.14em] text-ink uppercase">
                Partida, parada e curvas
              </h3>
              <ul className="mt-4 grid gap-x-10 gap-y-8 md:grid-cols-2 min-[1200px]:grid-cols-3">
                {trilhos.configuracoes.map((item) => (
                  <li key={item.titulo} className="border-t border-ink/10 pt-5">
                    <h4 className="text-base font-medium text-ink">{item.titulo}</h4>
                    <p className="mt-2 text-sm leading-[22px] text-quiet">{item.texto}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* Versão para área externa */}
      {versaoExterna ? (
        <section className="bg-mist">
          <Container className={sectionPad}>
            <Reveal>
              <div className="grid gap-10 min-[1200px]:grid-cols-2 min-[1200px]:items-center min-[1200px]:gap-16">
                {versaoExterna.imagem ? (
                  <div className="relative aspect-[4/3] overflow-hidden bg-white">
                    <Image
                      src={versaoExterna.imagem.src}
                      alt={versaoExterna.imagem.alt}
                      fill
                      sizes="(min-width: 1200px) 560px, 100vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div>
                  <Cabecalho rotulo="Área externa" titulo={versaoExterna.titulo} />
                  <p className="mt-6 text-base leading-[26px] text-quiet">{versaoExterna.texto}</p>
                  <ul className="mt-8 space-y-3">
                    {versaoExterna.itens.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-[22px] text-ink">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* Chamada final */}
      <Container className={sectionPad}>
        <div className="max-w-[760px]">
          <SectionTitle>
            {equipamento.chamadaFinal ??
              `${comArtigo(equipamento, { maiuscula: true })} sob medida para a sua escada.`}
          </SectionTitle>
          <p className="mt-6 text-base leading-[26px] text-quiet">
            Fale com a equipe Goldtech para avaliar o local, escolher o acabamento e receber o
            orçamento.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/#contato">Solicitar orçamento</ButtonLink>
            {livreto ? (
              <ButtonLink href={livreto} download variant="outline-dark">
                Baixar livreto (PDF)
              </ButtonLink>
            ) : null}
            <ButtonLink href="/catalogo" variant="outline-dark">
              Voltar ao catálogo
            </ButtonLink>
          </div>
        </div>
      </Container>
    </>
  )
}
