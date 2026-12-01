import Link from "next/link"
import { PageBody, PageIntro, PageMain } from "@/components/pages/SimplePage"
import { ButtonLink } from "@/components/ui/button-link"
import { qrAlvos, qrSvg, urlAbsoluta, type QrAlvo } from "@/lib/qrcode"
import { cn } from "@/lib/utils"

/** Página de QR Code (uso interno/marketing): exibe o QR e oferece download. */
export async function QrCodeView({ alvo }: { alvo: QrAlvo }) {
  const url = urlAbsoluta(alvo.path)
  const svg = await qrSvg(url)
  const download = `${alvo.path}/qrcode/download`

  return (
    <PageMain tone="mist">
      <PageBody>
        <PageIntro
          eyebrow="QR Code"
          title={alvo.titulo}
          summary="Ao escanear este QR Code, a pessoa é levada para a página abaixo."
        />

        <div className="mt-10 grid gap-10 min-[1200px]:grid-cols-[minmax(0,360px)_1fr] min-[1200px]:items-start">
          <div
            className="aspect-square w-full max-w-[360px] border border-ink/10 bg-white p-4 [&>svg]:block [&>svg]:size-full"
            role="img"
            aria-label={`QR Code para ${url}`}
            dangerouslySetInnerHTML={{ __html: svg }}
          />

          <div>
            <h2 className="text-xs tracking-[0.14em] text-ink uppercase">Endereço de destino</h2>
            <p className="mt-3 break-all text-base leading-[26px] text-ink">{url}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`${download}?formato=png`} download>
                Baixar PNG
              </ButtonLink>
              <ButtonLink href={`${download}?formato=svg`} download variant="outline-dark">
                Baixar SVG
              </ButtonLink>
            </div>
            <p className="mt-4 max-w-[34rem] text-sm leading-[22px] text-quiet">
              PNG (1024 px) para uso digital e redes sociais. SVG (vetor) para gráfica e impressão
              em qualquer tamanho.
            </p>

            <p className="mt-8">
              <Link href={alvo.path} className="text-sm text-ink underline underline-offset-4">
                Ver página de destino
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-ink/10 pt-8">
          <h2 className="text-xs tracking-[0.14em] text-ink uppercase">Todos os QR Codes</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 min-[1200px]:grid-cols-3">
            {qrAlvos.map((item) => (
              <li key={item.chave}>
                <Link
                  href={`${item.path}/qrcode`}
                  aria-current={item.chave === alvo.chave ? "page" : undefined}
                  className={cn(
                    "text-base text-quiet hover:text-ink",
                    item.chave === alvo.chave && "text-ink underline underline-offset-4",
                  )}
                >
                  {item.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </PageBody>
    </PageMain>
  )
}
