import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Todas as rotas do site são em minúsculas. Qualquer URL de página com maiúsculas
// (/Alpha, /ALPHA/qrcode, /Sobre) recebe redirect 308 para a versão em minúsculas.
//
// Isso também protege a rota dinâmica da raiz (src/app/[slug]): sem este redirect,
// /Sobre chegaria ao [slug] e o cache do Next gravaria um "Sobre.html" (404) que,
// em disco que não diferencia maiúsculas (Windows), sobrescreve o sobre.html real.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const minusculo = pathname.toLowerCase()
  if (pathname === minusculo) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = minusculo
  return NextResponse.redirect(url, 308)
}

export const config = {
  // Ignora arquivos internos do Next e qualquer caminho com extensão (imagens em /public etc.)
  matcher: ["/((?!_next/static|_next/image|.*\\.).*)"],
}
