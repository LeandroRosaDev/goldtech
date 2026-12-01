import { encontrarEquipamento } from "@/content/site"
import { respostaDownloadQr } from "@/lib/qrcode"

// GET /<slug>/qrcode/download?formato=png|svg
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const equipamento = encontrarEquipamento(slug)
  if (!equipamento) return new Response("Equipamento não encontrado", { status: 404 })

  return respostaDownloadQr(
    { chave: equipamento.slug, titulo: equipamento.nome, path: `/${equipamento.slug}` },
    request,
  )
}
