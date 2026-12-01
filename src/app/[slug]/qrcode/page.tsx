import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"
import { encontrarEquipamento, equipamentos } from "@/content/site"
import { QrCodeView } from "@/components/qrcode/QrCodeView"

type Params = { slug: string }

// Ver comentário em src/app/[slug]/page.tsx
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
  return { title: `QR Code — ${equipamento.nome}`, robots: { index: false, follow: false } }
}

export default async function EquipamentoQrCodePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const equipamento = encontrarEquipamento(slug)
  if (!equipamento) notFound()
  if (equipamento.slug !== slug) redirect(`/${equipamento.slug}/qrcode`)

  return (
    <QrCodeView
      alvo={{ chave: equipamento.slug, titulo: equipamento.nome, path: `/${equipamento.slug}` }}
    />
  )
}
