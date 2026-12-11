"use client"

import { useEffect, useState } from "react"
import { Dialog } from "@base-ui/react/dialog"
import QRCode from "qrcode"
import { X } from "lucide-react"

export type ModoDialogoRA = "qr" | "sem-suporte"

/** Endereço que o celular abre ao ler o QR: a página do equipamento pronta para a RA. */
export function urlRealidadeAumentada(slug: string, urlSite: string) {
  const { origin, hostname } = window.location
  // Em desenvolvimento o QR apontaria para a máquina local; usa o endereço do site.
  const local = hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]"
  return `${local ? urlSite : origin}/${slug}?ra=1#visualizador-3d`
}

const compatibilidade =
  "Funciona no Chrome em celulares Android compatíveis com o Google Play Services para RA e no Safari em iPhone ou iPad com iOS 12 ou superior."

export function DialogoRealidadeAumentada({
  aberto,
  aoMudar,
  modo,
  nomeComArtigo,
  url,
}: {
  aberto: boolean
  aoMudar: (aberto: boolean) => void
  modo: ModoDialogoRA
  /** Ex.: "a Alpha", "o Omega". */
  nomeComArtigo: string
  /** Endereço codificado no QR (modo "qr"). */
  url: string
}) {
  const [qr, setQr] = useState<{ url: string; svg: string } | null>(null)

  useEffect(() => {
    if (!aberto || modo !== "qr" || !url || qr?.url === url) return
    let cancelado = false
    QRCode.toString(url, { type: "svg", errorCorrectionLevel: "Q", margin: 2 })
      .then((svg) => {
        if (!cancelado) setQr({ url, svg })
      })
      .catch(() => {
        if (!cancelado) setQr(null)
      })
    return () => {
      cancelado = true
    }
  }, [aberto, modo, url, qr?.url])

  return (
    <Dialog.Root open={aberto} onOpenChange={(proximo) => aoMudar(proximo)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-[440px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[2px] bg-white p-6 text-ink shadow-xl transition duration-150 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 sm:p-8">
          <Dialog.Close
            aria-label="Fechar"
            className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-[2px] text-ink transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-ink"
          >
            <X aria-hidden className="size-4" />
          </Dialog.Close>

          <p className="text-xs tracking-[0.14em] text-quiet uppercase">Realidade aumentada</p>
          <Dialog.Title className="mt-3 pr-8 text-2xl leading-tight font-medium tracking-tight">
            {modo === "qr" ? `Veja ${nomeComArtigo} no seu ambiente` : "Seu aparelho não abriu a realidade aumentada"}
          </Dialog.Title>

          {modo === "qr" ? (
            <>
              <Dialog.Description className="mt-3 text-sm leading-[22px] text-quiet">
                A realidade aumentada usa a câmera do celular para mostrar o equipamento em tamanho
                real no seu espaço.
              </Dialog.Description>
              <div className="mx-auto mt-6 aspect-square w-full max-w-[240px] border border-ink/10 bg-white p-2">
                {qr?.url === url ? (
                  <div
                    role="img"
                    aria-label={`QR Code para abrir ${nomeComArtigo} em realidade aumentada no celular`}
                    className="size-full [&>svg]:size-full"
                    dangerouslySetInnerHTML={{ __html: qr.svg }}
                  />
                ) : (
                  <div className="size-full animate-pulse bg-mist" />
                )}
              </div>
              <ol className="mt-6 space-y-2.5 text-sm leading-[22px]">
                {[
                  "Aponte a câmera do celular para o código.",
                  "Toque no link que aparecer.",
                  "Toque em “Ver no seu ambiente” e mova o celular devagar sobre o chão.",
                ].map((passo, indice) => (
                  <li key={passo} className="flex gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs text-white tabular-nums">
                      {indice + 1}
                    </span>
                    <span className="pt-0.5">{passo}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-xs leading-5 text-quiet">{compatibilidade}</p>
            </>
          ) : (
            <>
              <Dialog.Description className="mt-3 text-sm leading-[22px] text-quiet">
                Este navegador ou aparelho não oferece realidade aumentada. Tente abrir esta página no
                Chrome (Android) ou no Safari (iPhone). Enquanto isso, você pode explorar {nomeComArtigo} no
                visualizador 3D.
              </Dialog.Description>
              <p className="mt-6 text-xs leading-5 text-quiet">{compatibilidade}</p>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
