import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { buildContentSecurityPolicy, createNonce } from "@/lib/csp";

/**
 * Boundary do Next 16, no lugar de middleware.ts.
 * Gera nonce por requisição e emite a CSP dinâmica. SPEC_001 R44.
 * Os cabeçalhos estáticos ficam em next.config.ts.
 */
export function proxy(request: NextRequest) {
  const nonce = createNonce();
  const isDev = process.env.NODE_ENV !== "production";
  const csp = buildContentSecurityPolicy(nonce, isDev);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("x-nonce", nonce);

  return response;
}

/**
 * O boundary só precisa rodar em requisição de **documento**, que é onde o nonce da CSP é
 * consumido. A versão anterior do matcher excluía apenas `_next/static` e `_next/image`, e
 * por isso rodava também em tudo que mora em `public/`: as cinco imagens de projeto, os
 * ícones e o vídeo do hero, que sozinho tem 35.432.155 bytes. Cada um desses pedidos
 * pagava a geração de nonce e a montagem da CSP sem nenhum uso.
 *
 * Os cabeçalhos de segurança estáticos de `next.config.ts` continuam valendo para essas
 * rotas, porque lá o `source` é `/(.*)`. O que sai daqui é só o trabalho por requisição.
 */
export const config = {
  matcher: [
    {
      source:
        "/((?!api|_next/static|_next/image|assets|icons|favicon.ico|icon.png|icon-dark.png|robots.txt|sitemap.xml|opengraph-image).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
