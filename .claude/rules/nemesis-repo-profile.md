---
trigger: always_on
status: active
scope: repo-local
repo: Aydara
last_updated: 2026-07-28
---

# Perfil do repo: Aydara, Design & Tecnologia

> Adaptado do metodo de harness Nemesis (SDD). As skills e workflows em `.devin/` e `.claude/`
> leem **deste arquivo** tudo que depende de stack: comandos, paths e regras de linguagem.
> Espelhos: `.devin/rules/nemesis-repo-profile.md` e `.claude/rules/nemesis-repo-profile.md`.

## Identidade

- **Nome:** Aydara, Design & Tecnologia.
- **Origem do nome:** palavra cunhada a partir de Anthonella, Yasmim e Dandara (a Akita Inu
  da casa). E marca da familia, e a historia e contada uma unica vez na pagina `/sobre`.
- **Descritor institucional:** "Design & Tecnologia", sempre ao lado da marca.
- **Papel do repositorio:** site institucional da Aydara em `aydara.design`.
- **Posicionamento:** prototipo qualquer ferramenta faz; software que aguenta producao e
  engenharia. O estudio vende a distancia entre os dois.
- **Fase atual:** fase 1, site publicavel. Sem blog, sem CMS, sem area autenticada, sem
  idioma ingles, sem pagina de precos.
- **Stack:** Bun, Next.js App Router, React, TypeScript estrito, Tailwind CSS, Biome, Zod,
  next-intl (estrutura pronta, EN so na fase 2).
- **UI:** tema claro como base, blocos escuros como pontuacao. Nao e dark theme.

## Quatro frentes de servico (fonte de verdade do conteudo)

```text
1. Sites e Hotsites de Vendas
2. Sistemas, Dashboards e Portais Multi-servico
3. Rebrand e Modernizacao de Software
4. Automacoes Inteligentes e Integracoes de IA
```

Nenhuma frente e renomeada, fundida ou dividida sem ordem literal do Fernando.

## Tres modelos de contratacao (substituem a tabela de precos)

```text
Escopo fechado    entregaveis, prazo e criterio de validacao definidos na partida
Escopo aberto     necessidade clara sem todas as respostas, plano ajustado por ciclo
Extensao de time  capacidade de design e engenharia acoplada ao time do cliente
```

## Comandos de validacao (por fase)

| Fase | Comando | Observacao |
|---|---|---|
| **Apos qualquer alteracao de codigo** | `bun run typecheck` (`tsc --noEmit`) | **OBRIGATORIO** |
| Lint | `bun run lint` | Biome, quando mexer em UI |
| Format | `bun run format` | so quando pedido ou no finishing |
| Portao de resultado | ver `nemesis-outcome-gate.md` | faixa PROFUNDA |
| Security scan | skill `aydara-security-scan` | sob demanda |
| Figma pixel audit | skill `aydara-figma-pixel-audit` | sob demanda |

### Proibicoes de comando (agente), lei dura

```text
[NUNCA] bun run dev     -> Fernando roda e valida no navegador
[NUNCA] bun run build   -> nao usar como gate de validacao do agente
[SEMPRE] bun run typecheck apos qualquer mudanca em TS/TSX/config de tipos
```

Validacao visual e de runtime e **exclusiva do Fernando**.

## Paths de processo (SDD)

- Specs: `Feature-Documentation/SPECS/SPEC_NNN_nome.md`
- Plans: `Feature-Documentation/PLANS/PLAN_NNN_nome.md`
- Issues: `Feature-Documentation/ISSUE/`
- Security: `Feature-Documentation/SECURITY/`
- Figma: `Feature-Documentation/FIGMA/`
- PRs: `docs/PR/`
- Autorizacoes de uso de marca de cliente: `legal/autorizacoes/`
- Trust Ledger: `.devin/ledger/trust-ledger.md` (espelho `.claude/`)
- Memoria de licoes: `.devin/memory/INDEX.md` (espelho `.claude/`)

## Estrutura de produto (fonte de verdade)

```text
src/
  app/
    page.tsx                # Inicio
    solucoes/               # indice + 4 frentes
    projetos/               # indice + [slug]
    sobre/
    contato/
    legal/                  # privacidade, termos
    api/contato/            # endpoint do formulario
    globals.css
    layout.tsx
  components/
    ui/                     # Button, Card, Input, Badge, Accordion, Field
    layout/                 # Header, Footer, Nav
    home/                   # secoes da home
    projects/               # ProjectCard, ProjectDetail (com trava de sigilo)
    services/               # ServiceCard, ServiceDetail
    forms/                  # ShortForm, LongForm
  content/
    services.ts             # as 4 frentes e seus pacotes
    projects.ts             # portfolio tipado
    faq.ts
    engagement-models.ts    # escopo fechado, escopo aberto, extensao de time
  data/
    design-tokens.ts
    nav-config.ts
  lib/
    validation.ts           # schemas Zod
    rate-limit.ts
    mailer.ts
    safe-url.ts
  types/
  utils/
```

> Codigo de produto **sempre** sob `src/`. Na raiz: apenas configs, `public/`, README,
> harness, `Feature-Documentation/`, `docs/` e `legal/`.

## Regras de linguagem (as 6 regras do rule-control)

1. **TypeScript/TSX.** Codigo de produto novo em `src/**/*.{ts,tsx}`. Sem UI kit pesado
   (proibido shadcn, Radix, MUI). Nao criar `app/`, `components/` ou `lib/` na raiz.
2. **Toolchain Bun + Next + Biome.** `bun run typecheck` apos qualquer alteracao.
   Proibido introduzir npm/yarn/ESLint sem pedido.
3. **Areas sensiveis:** `src/app/api/**`, endpoint de contato, headers em `next.config.ts`,
   variaveis de ambiente, e o componente de projeto (trava de sigilo). Plano que toque
   superficie sensivel declara `sensitive_surface: true`.
4. **Escopo da spec.** Nenhuma tarefa modifica arquivo fora de FILES INVOLVED da SPEC.
5. **Git e exclusivamente do humano.** Nenhuma tarefa executa git de escrita.
6. **Artefatos:** nao commitar segredos (`.env*`). Nao inventar rotas sem SPEC.

## Guardas de produto (Aydara)

### Proibicoes de conteudo, lei dura

- **PROIBIDO qualquer preco, faixa de valor, "a partir de" ou ancora comercial** em
  qualquer pagina. A rota `/precos` **nao existe**. O que ocupa esse lugar sao os tres
  modelos de contratacao.
- **PROIBIDO depoimento** sem nome real, empresa real e autorizacao escrita arquivada em
  `legal/autorizacoes/`. Sem isso, a secao nao existe e o espaco vira mais um projeto.
- **PROIBIDA metrica sem fonte declarada.** Contador de "anos", "projetos entregues" ou
  "satisfacao" so entra com numero verdadeiro e verificavel.
- **PROIBIDO travessao** (em dash) em qualquer texto do site.
- **PROIBIDO conteudo placeholder** ou lorem ipsum em qualquer ambiente publicado.
- **PROIBIDO logotipo de cliente** sem autorizacao escrita arquivada.

### Design system

- Base clara `#FAF8F5`, superficie `#F0EBE4`, tinta `#1A1815`, tinta secundaria `#5F5850`,
  acento primario ruivo `#C25A2C`, acento secundario verde-azulado `#1F5F5B`,
  linha `#E0D9CF`, erro `#A32B22`.
- Tipografia: grotesca de peso alto nos titulos (600 a 700), corpo na mesma familia peso
  400 com minimo 17px desktop e 16px mobile, monoespaçada **restrita** a stack, etiqueta e
  metrica. Nunca monoespaçada em texto corrido.
- Blocos claros e escuros alternados para dar ritmo a rolagem.
- Simbolo da marca: espiral fechada de linha continua, abstracao geometrica da cauda da
  Akita Inu. **PROIBIDA** qualquer figuracao de cachorro, mascote, gradiente decorativo ou
  efeito tridimensional.
- Sem shadcn, Radix, MUI ou qualquer kit pesado.

### Requisitos nao funcionais (contratuais)

- LCP abaixo de 2,5s em 4G movel.
- JavaScript da home abaixo de 120KB comprimido.
- WCAG 2.1 nivel AA: navegacao por teclado, foco visivel, contraste verificado, marcos
  semanticos, formulario com rotulo associado e erro ligado por `aria-describedby`.
- Lighthouse acima de 90 nas quatro categorias.
- CSP com nonce, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` bloqueando
  camera, microfone e geolocalizacao.
- Rate limiting no endpoint de contato, validacao Zod `.strict()` no corpo, honeypot mais
  verificacao temporal contra spam, sem CAPTCHA de terceiro.

### Trava de sigilo (regra de codigo, nao de disciplina)

O componente de projeto **deve recusar** renderizar `clientName`, `clientLogo` ou qualquer
midia com `showsClientBrand: true` quando `disclosure !== "public"` ou
`authorizationOnFile !== true`. Isso e requisito funcional, verificado no review.

## Validacao UI/UX humana (gate de produto)

Apos implementacao de paginas ou componentes de UI: o agente entrega typecheck verde e
**PARA** para o Fernando validar no browser antes de `finishing-branch`.
