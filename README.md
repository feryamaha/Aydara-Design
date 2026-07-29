# Aydara, Design & Tecnologia

Site institucional do estudio de design e tecnologia Aydara.

## Stack

- **Runtime:** Bun 1.3
- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS 3, Framer Motion
- **Linguagem:** TypeScript 5.9 (strict)
- **Lint/Format:** Biome 2.5
- **Validacao:** Zod 3
- **Formularios:** React Hook Form 7
- **Email:** Nodemailer 7

## Requisitos

- Bun 1.3+
- Node 22+

## Instalacao

```bash
bun install
```

## Scripts

| Comando | Descricao |
|---------|-----------|
| `bun run dev` | Servidor de desenvolvimento |
| `bun run build` | Build de producao |
| `bun run start` | Servidor de producao |
| `bun run typecheck` | Verificacao de tipos (`tsc --noEmit`) |
| `bun run lint` | Lint com Biome |
| `bun run format` | Formatacao com Biome |
| `bun run generate:icons` | Regenera `src/scripts/IconsList.tsx` a partir de SVGs em `public/assets/icons/` |

## Variaveis de ambiente

Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

| Variavel | Obrigatoria | Descricao |
|----------|-------------|-----------|
| `NEXT_PUBLIC_SITE_URL` | Sim | URL publica do site (metadataBase, canonical, sitemap) |
| `CONTACT_SMTP_URL` | Nao | SMTP para envio do formulario de contato |
| `CONTACT_TO` | Nao | Email de destino do formulario |

Sem as variaveis de SMTP, o endpoint de contato valida e registra em log, mas nao envia email.

## Estrutura

```
src/
  app/                    # Rotas (App Router)
    page.tsx              # Home
    solucoes/             # Indice + 4 frentes de servico
    projetos/             # Indice + [slug]
    sobre/                # Pagina institucional
    contato/              # Formulario de contato
    legal/                # Privacidade e termos
    api/contato/          # Endpoint do formulario
    layout.tsx            # Layout raiz (Header, Footer, Preloader)
    globals.css           # Estilos globais
  components/
    PageHome/             # Secoes da home (Hero, Services, FAQ, etc.)
    PageContato/          # Secoes da pagina de contato
    PageProjetos/         # Secoes de projetos
    PageSolucoes/         # Secoes de solucoes
    PageLegal/            # Secoes legais
    layout/               # Header, Footer, Nav, MobileMenu, Preloader, WhatsAppFloat
    ui/                   # Button, Card, Input, Badge, Accordion, Logo, etc.
    shared/               # CtaBlock, Reveal, ServiceBlock, FaqList
    forms/                # ShortForm, LongForm
  data/                   # Conteudo tipado (services, projects, faq, seo, nav, etc.)
  hooks/                  # Hooks compartilhados e por pagina
  lib/                    # utils (cn), csp, mailer, rate-limit, safe-url, project-disclosure
  schemas/                # Schemas Zod
  scripts/                # generateIcons.js, Icon.tsx, IconsList.tsx (gerado)
  types/                  # Tipos TypeScript do dominio
  proxy.ts                # Middleware Next 16 (CSP com nonce)
public/
  assets/icons/           # SVGs fonte para geracao de icones
```

### Icones

Os icones sao gerados automaticamente. Para adicionar ou alterar um icone:

1. Coloque o arquivo `.svg` em `public/assets/icons/`
2. Rode `bun run generate:icons`

O script le todos os SVGs da pasta, converte para componentes React e escreve `src/scripts/IconsList.tsx`. **Nao edite `IconsList.tsx` manualmente.**

## Design system

### Cores

| Token | Hex | Uso |
|-------|-----|-----|
| `base` | `#FAF8F5` | Fundo claro principal |
| `surface` | `#F0EBE4` | Superficies (cards) |
| `line` | `#E0D9CF` | Bordas e divisores |
| `ink` | `#1A1815` | Tinta (texto, blocos escuros) |
| `ink2` | `#5F5850` | Tinta secundaria |
| `accent` | `#C25A2C` | Acento ruivo (CTA, selo, hover) |
| `accent2.500` | `#1F5F5B` | Acento verde-azulado |

### Tipografia

- **Inter** (variable): titulos e corpo
- **Fragment Mono** (variable): etiquetas, metricas, stack

Classes semanticas: `TypographyDisplay`, `TypographyH1` a `TypographyH4`, `TypographyLead`, `TypographyBody`, `TypographyEyebrow`, `TypographyMono`.

### Breakpoints

| Nome | Min-width |
|------|-----------|
| `@mobile` | 639px |
| `@tablet` | 999px |
| `@laptop` | 1025px |
| `@Desktop` | 1281px |

## Seguranca

- CSP com nonce dinamico (`src/proxy.ts`)
- Headers estaticos em `next.config.ts`: HSTS, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy, Permissions-Policy
- Rate limiting no endpoint de contato (`src/lib/rate-limit.ts`)
- Validacao Zod `.strict()` no body da API
- Honeypot e verificacao temporal no formulario
- Trava de sigilo: componente de projeto recusa renderizar marca do cliente quando `disclosure !== "public"` ou `authorizationOnFile !== true` (`src/lib/project-disclosure.ts`)

## Paginas

| Rota | Descricao |
|------|-----------|
| `/` | Home com Hero, servicos, projetos, FAQ, CTA |
| `/solucoes` | Indice das 4 frentes |
| `/solucoes/[slug]` | Detalhe de cada frente |
| `/projetos` | Portfolio |
| `/projetos/[slug]` | Detalhe de projeto (com trava de sigilo) |
| `/sobre` | Pagina institucional |
| `/contato` | Formulario de contato |
| `/legal/privacidade` | Politica de privacidade |
| `/legal/termos` | Termos de uso |

## Licenca

Uso interno. Todos os direitos reservados.
