import QRCode from "qrcode"
import { equipamentos, siteConfig } from "@/content/site"

/** Um destino com QR Code: página pública + página do QR (`<path>/qrcode`). */
export type QrAlvo = {
  /** Usado no nome do arquivo baixado: qrcode-<chave>.png */
  chave: string
  titulo: string
  /** Caminho da página de destino, ex.: "/alpha" */
  path: string
}

export const qrCatalogo: QrAlvo = { chave: "catalogo", titulo: "Catálogo", path: "/catalogo" }

export const qrAlvos: QrAlvo[] = [
  qrCatalogo,
  ...equipamentos.map((item) => ({ chave: item.slug, titulo: item.nome, path: `/${item.slug}` })),
]

const opcoes = {
  errorCorrectionLevel: "Q",
  margin: 4,
  color: { dark: "#000000", light: "#ffffff" },
} as const

/** URL de produção, independente de onde a página do QR está aberta. */
export function urlAbsoluta(path: string) {
  return `${siteConfig.url}${path}`
}

export function qrSvg(url: string) {
  return QRCode.toString(url, { ...opcoes, type: "svg" })
}

export function qrPng(url: string) {
  return QRCode.toBuffer(url, { ...opcoes, type: "png", width: 1024 })
}

/** Resposta de download (PNG ou SVG) usada pelos route handlers. */
export async function respostaDownloadQr(alvo: QrAlvo, request: Request) {
  const formato = new URL(request.url).searchParams.get("formato") === "svg" ? "svg" : "png"
  const url = urlAbsoluta(alvo.path)
  const nome = `qrcode-${alvo.chave}.${formato}`

  const corpo = formato === "svg" ? await qrSvg(url) : new Uint8Array(await qrPng(url))

  return new Response(corpo, {
    headers: {
      "Content-Type": formato === "svg" ? "image/svg+xml; charset=utf-8" : "image/png",
      "Content-Disposition": `attachment; filename="${nome}"`,
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  })
}
