import { qrCatalogo, respostaDownloadQr } from "@/lib/qrcode"

// GET /catalogo/qrcode/download?formato=png|svg
export async function GET(request: Request) {
  return respostaDownloadQr(qrCatalogo, request)
}
