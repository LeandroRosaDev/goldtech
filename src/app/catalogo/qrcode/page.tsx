import type { Metadata } from "next"
import { QrCodeView } from "@/components/qrcode/QrCodeView"
import { qrCatalogo } from "@/lib/qrcode"

export const metadata: Metadata = {
  title: "QR Code — Catálogo",
  robots: { index: false, follow: false },
}

export default function CatalogoQrCodePage() {
  return <QrCodeView alvo={qrCatalogo} />
}
