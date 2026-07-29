---
spec: SPEC_001
titulo: Site institucional Aydara, fase 1 publicavel
versao: 3 (reescrita apos reprovacao total e ISSUE_001)
faixa: PROFUNDA
sensitive_surface: true
status: ativa
data: 2026-07-28
fonte_de_conteudo: CONTEUDO-SITE.md
fonte_de_componentes: Hotsite_DentalUNI_v0, Portal-Odontolife_Auclan-Design, Dashboard-DentalUNI
fonte_de_scaffold: os mesmos tres projetos
fonte_de_estilo_visual: https://insany.com.br (medido nesta sessao)
issue_relacionada: ISSUE_001_violacao-copia-componentes-task-23.md
---

# SPEC_001 v3, Site institucional Aydara, fase 1 publicavel

## Historico de versoes

| Versao | O que era | Por que caiu |
|---|---|---|
| 1 | Tailwind 4 com `@theme` no CSS, componentes autorais, `src/content/` | Ordem literal do Fernando: Next 16.2.9, Tailwind config-first, componentes copiados da Dental, scaffold Dental |
| 2 | Arquitetura Dental correta, mas o verbo era "portar" | "Portar" foi executado como "reescrever adaptado". Gerou `ISSUE_001`. Fernando reprovou tudo e apagou o `src/` |
| **3** | Verbo unico: **`cp`**. Estilo visual: **Insany, medido**. Arquitetura: **scaffold Dental** | Versao ativa |

## REQUEST

Construir do zero o site institucional da Aydara em Next.js App Router sobre Bun, do
bootstrap ate o estado publicavel em localhost, sob tres origens obrigatorias e
independentes:

1. **Componentes**: **copiados** com `cp` dos projetos Dental UNI e Odontolife. Copiar,
   nao reescrever, nao reinventar, nao "adaptar".
2. **Scaffold de pastas**: identico ao dos mesmos projetos.
3. **Estilo visual**: o de `https://insany.com.br`, medido nesta sessao, aplicado com a
   paleta da Aydara.

Todo o texto vem literalmente de `CONTEUDO-SITE.md`.

## CATEGORY

Feature (greenfield, multi-modulo, superficie sensivel).

## PROBLEM

Sintomas observaveis no estado atual, verificados por `ls` em 28/07/2026:

- A raiz contem apenas `AGENTS.md` (restaurado nesta sessao), `CONTEUDO-SITE.md`,
  `PROMPT-INICIAL.md`, `Feature-Documentation/`, `legal/`, `.devin/`, `.claude/`.
- `src/`, `node_modules/`, `package.json`, `tsconfig.json`, `tailwind.config.ts`,
  `next.config.ts`, `biome.json` e `postcss.config.js` **nao existem**. O Fernando apagou
  o ciclo anterior por reprovacao total.
- `bun run typecheck` nao pode ser executado.
- `git status` retorna `fatal: not a git repository`.
- `Feature-Documentation/ISSUE/ISSUE_001_violacao-copia-componentes-task-23.md` registra a
  causa da reprovacao: componentes reescritos onde a ordem era copiar.
- O Trust Ledger registra duas entradas do ciclo anterior, uma delas `FAIL` de execucao.

## CONTEXT

### C1. Causa raiz herdada da ISSUE_001

A ISSUE_001 concluiu: "o agente leu a origem e tratou 'portar' como 'reescrever adaptado',
em vez de 'copiar o arquivo e trocar somente o que o plano manda trocar'". Esta SPEC elimina
a ambiguidade removendo o verbo "portar" do vocabulario e substituindo por um procedimento
mecanico e auditavel (ver R3).

### C2. Estilo visual da Insany, medido nesta sessao

Valores obtidos por execucao de JavaScript sobre `https://insany.com.br` em viewport
1280x720, nao por memoria nem por estimativa:

| Papel | Medido na Insany | Traducao Aydara |
|---|---|---|
| Fundo claro | `rgb(255,255,255)`, 115 ocorrencias | `#FAF8F5` (base) |
| Fundo alternado | `rgb(245,245,245)` | `#F0EBE4` (surface) |
| Fundo escuro (pontuacao) | `rgb(10,10,10)`, 45 ocorrencias | `#1A1815` (ink) |
| Texto primario | `rgb(10,10,10)` / `rgb(9,9,9)` | `#1A1815` |
| Texto secundario | `rgba(10,10,10,0.6)` | `#5F5850` (ink2) |
| Acento cromatico | ausente na Insany | `#C25A2C` (lei do repo, invariante 13) |
| Display gigante | `144px` / lh `132.48px` (0.92) / ls `-8.64px` (-0.06em) / w600 | `clamp(3.5rem, 9vw, 9rem)`, mesma metrica |
| Titulo de secao | `60px` / lh `66px` (1.1) / ls `-3.6px` (-0.06em) / w600 | `clamp(2.25rem, 5vw, 3.75rem)` |
| Titulo de bloco escuro | `86px` / lh `86px` (1.0) / ls `-0.6px` / w600 | `clamp(2.75rem, 6.5vw, 5.375rem)` |
| Titulo de card | `40px` / lh `44px` (1.1) / ls `-2.4px` (-0.06em) / w600 | `clamp(1.75rem, 3.2vw, 2.5rem)` |
| Chamada de hero | `22px` / ls `-0.88px` (-0.04em) / w500 | `clamp(1.25rem, 2vw, 1.5rem)` |
| Corpo | `16px` / lh `22.4px` (1.4) / ls `-0.64px` / w500 | `17px` desktop e `16px` mobile (perfil manda), lh 1.55, ls -0.01em |
| Corpo pequeno | `14px` / lh `18.2px` (1.3) / w500 | `14px` |
| Botao | radius `50px`, padding `18px 30px` (grande) e `9px 12px` (pequeno), fundo `#0A0A0A` ou branco | mesma geometria, fundo `#1A1815` ou `#FAF8F5`, variante de acento `#C25A2C` |
| Gutter de grade | `4px` em grades de 4 e 6 colunas | `4px`, assinatura visual mantida |
| Padding vertical de secao | `200px` topo e base | `200px` desktop, `96px` mobile |
| Container | `~1193px` a `1225px` | `1200px` |
| Raios | `50px` (pilula), `14px` (card), `12px`, `11px` | `50px`, `14px`, `12px` |
| Tipografia | `Inter` (grotesca) com `Fragment Mono` para etiqueta e numero | `Inter` mais `Fragment Mono`, mesma dupla, por `next/font/google` |

**Limite do que se copia da Insany**: escala tipografica, tracking, ritmo de blocos,
gutters, geometria de botao e arquitetura de informacao. Nao se copia conteudo, texto,
imagem, codigo, marca nem a ausencia de acento cromatico. A paleta e a marca sao da Aydara.

### C3. Conflito declarado com o PROMPT-INICIAL

`PROMPT-INICIAL.md` linha 63 diz que da Insany se copia a arquitetura de informacao
"nunca o conteudo nem a identidade visual". A ordem literal do Fernando de 28/07/2026 diz
que o design visual segue o estilo da Insany. A ordem literal prevalece (invariante 1) e o
alcance fica delimitado em C2: estilo visual sim, identidade e conteudo nao.

### C4. Arquitetura de referencia lida no disco (lei F1)

| Fato | Onde foi lido |
|---|---|
| Tailwind `3.4.19` com `tailwind.config.ts` carregando cores, `fontSize`, `screens`, `container`, `boxShadow`, `keyframes`, `animation` e `plugin(({addUtilities, theme}))` com utilitarios `.Typography*` | `Hotsite_DentalUNI_v0/tailwind.config.ts`, `Portal-Odontolife_Auclan-Design/tailwind.config.ts` |
| `globals.css` com as tres diretivas `@tailwind`, `@layer base` com `body`, `@layer utilities` com scrollbar. Nenhuma cor, nenhuma tipografia | `Hotsite_DentalUNI_v0/src/app/globals.css` |
| `cn()` em `twMerge(clsx(...))` | `Hotsite_DentalUNI_v0/src/lib/utils.ts` |
| Componentes com `variant`/`size` em uniao literal | `.../components/ui/{Button,Badge}.tsx` |
| Acordeao proprio em dois arquivos, sem Radix | `Hotsite_DentalUNI_v0/src/components/ui/accordion{,-primitive}.tsx` |
| Formularios com `react-hook-form` via `FloatingLabelInput` e `DropInput` | `Hotsite_DentalUNI_v0/src/components/ui/` |
| Icones por `src/scripts/Icon.tsx` mais `IconsList.tsx` gerado de `public/assets/icons/*.svg` | `Hotsite_DentalUNI_v0/src/scripts/` |
| Camadas `app/`, `components/{ui,shared,layout,Page*}`, `data/`, `hooks/`, `lib/`, `schemas/`, `scripts/`, `types/`, `utils/` | ambos |
| Next 16 usa `src/proxy.ts` como boundary, no lugar de `middleware.ts` | `Portal-Odontolife_Auclan-Design/src/proxy.ts` |
| Cabecalhos estaticos em `next.config`, CSP dinamico fora dele | `Portal-Odontolife_Auclan-Design/next.config.js` |
| `tsconfig.json` com `baseUrl: "./src"` e `paths: { "@/*": ["./*", "./src/*"] }` | ambos |

### C5. Fonte de conteudo

`CONTEUDO-SITE.md`, secoes 0 a 8:

| Secao do arquivo | Destino |
|---|---|
| 0. Dados fixos | `src/data/site-config.ts` |
| 1.1, 1.2, 1.5, 1.6, 1.8, 1.10 | `src/data/PageHome/*.ts` |
| 1.4 blocos 001 a 004 e 2.1 a 2.4 | `src/data/services.ts` |
| 1.7 | `src/data/engagement-models.ts` |
| 1.9 | `src/data/faq.ts` |
| 3. Projetos 1 a 8 | `src/data/projects.ts` |
| 4. Sobre | `src/data/PageSobre/about.ts` |
| 5. Contato | `src/data/PageContato/contact-form.ts` |
| 6. Legais | `src/data/legal.ts` |
| 7. Metadados | `src/data/seo.ts` |
| 8. Interface | `src/data/ui-strings.ts` |

### C6. Assumpcoes declaradas

1. **`src/data/` e nao `src/content/`.** `Arquitetura-pastas-arquivos.md` deste harness
   define `data/` como copy estatica, e os tres projetos usam `src/data/`. A ordem literal
   ("mesma arquitetura de scaffold") desempata. Divergencia com `AGENTS.md` secao 3 ja
   corrigida na restauracao do `AGENTS.md` nesta sessao.
2. **`tailwind.config.ts` e a unica fonte de estilo.** Nao existe `src/data/design-tokens.ts`;
   criar duplicaria a paleta e contraria a ordem literal.
3. **Biome e nao ESLint**, apesar de os projetos de origem usarem ESLint. Manda o invariante
   3 do `AGENTS.md` e a ordem literal ("qualidade Biome").
4. **Versoes fixadas**: Next `16.2.9` (ordem literal, existe no registro), React e React DOM
   `19.2.3`, TypeScript `5.9.3`, Tailwind `3.4.19`, PostCSS `8.5.10`, Autoprefixer `10.4.21`,
   Biome `2.5.6`, Zod `3.25.76`, react-hook-form `7.83.0`, `@hookform/resolvers` `5.5.7`,
   `clsx` `2.1.1`, `tailwind-merge` `3.6.0`, `nodemailer` `7.0.9`.
5. **Tipografia por `next/font/google`**: `Inter` e `Fragment Mono`, a mesma dupla medida na
   Insany. `fonts.googleapis.com` respondeu 200 nesta maquina. `next/font` auto-hospeda no
   build, sem requisicao externa em runtime, o que mantem a CSP fechada.
6. **Contagem real dos projetos**: cinco `anonymized` (projetos 1 a 5) e tres `own_product`
   (projetos 6 a 8). O `PROMPT-INICIAL.md` diz "seis e tres", que soma nove para oito
   projetos. O arquivo de conteudo prevalece.
7. **Fase 1 monolingue PT-BR**, sem `[locale]` e sem `next-intl`.
8. **Sem SMTP configurado**: o endpoint valida, registra log estruturado e devolve sucesso.
9. **Git nao inicializado**: `git branch --show-current` e `git status --short` falham com
   `fatal: not a git repository`. O agente nao inicializa; git de escrita e do Fernando.

## REQUIREMENTS

### R1. Toolchain

1. `package.json` com Bun e as versoes de C6.4. Scripts `dev`, `build`, `start`,
   `typecheck`, `lint`, `format`, `generate:icons`, `outcome-gate`. `dev` e `build`
   existem e **nunca** sao executados pelo agente.
2. `tsconfig.json` copiado de `Portal-Odontolife_Auclan-Design/tsconfig.json`.
3. `postcss.config.js` copiado de `Hotsite_DentalUNI_v0/postcss.config.js`.
4. `next.config.ts` na forma do `Portal-Odontolife_Auclan-Design/next.config.js`:
   `reactStrictMode`, `poweredByHeader: false`, `turbopack.resolveAlias`, bloco
   `securityHeaders`.
5. `biome.json` com regras recomendadas. Sem ESLint, sem Prettier, sem npm, sem yarn.

### R2. Estilo, tudo em `tailwind.config.ts`

6. `tailwind.config.ts` na estrutura dos projetos de origem, com os valores de C2:
   - `content` sobre `./src/{app,components,lib}/**/*`;
   - `theme.extend.colors` com a paleta Aydara em escalas (`primary` 25 a 950 de `#C25A2C`,
     `neutral` 25 a 950 de `#FAF8F5` a `#1A1815`, `base`, `surface`, `line`, `ink`,
     `accent`, `auxiliary` com `success`, `danger`, `info`, `warning`);
   - `theme.fontSize` com a escala medida em C2, incluindo `display`, `h1`, `h2`, `h3`;
   - `theme.screens` com `...defaultTheme.screens` mais `@mobile`, `@tablet`, `@laptop`,
     `@Desktop`, `@Desktop1440`, `@LargeDesktop`, `@UltraWide`;
   - `theme.container` centrado em `1200px`;
   - `fontFamily` lendo `var(--font-inter)` e `var(--font-fragmentMono)`;
   - `boxShadow`, `keyframes`, `animation`;
   - `plugin(({ addUtilities, theme }))` com `.TypographyDisplay`, `.TypographyH1`,
     `.TypographyH2`, `.TypographyH3`, `.TypographyLead`, `.TypographyBody`,
     `.TypographySm`, `.TypographyEyebrow`, `.TypographyMono`, `.TypographyIndex`,
     mais `.line-height-*`, `.letter-spacing-*` e `.scrollbar-none`.
7. `src/app/globals.css` contem **apenas** as tres diretivas `@tailwind`, `@layer base` com
   `body` e foco visivel, e `@layer utilities` com scrollbar. Nenhuma cor de marca, nenhum
   token, nenhuma regra de tipografia.

### R3. Regra de copia literal (lei desta SPEC, nascida da ISSUE_001)

8. Para todo arquivo com equivalente nos projetos de origem, o procedimento e **mecanico**:

```bash
cp "<PATH_ABSOLUTO_DA_ORIGEM>" "<PATH_DESTINO>"
```

9. Depois do `cp`, o unico diff autorizado sobre o arquivo copiado e:
   - **(a)** troca de token de classe de cor da Dental pelo token Aydara
     (ex.: `bg-red600` para `bg-primary-600`, `text-gray950` para `text-neutral-950`);
   - **(b)** troca de geometria para o valor medido na Insany quando o PLAN pedir
     explicitamente naquele arquivo (ex.: `rounded-md` para `rounded-[50px]` no `Button`);
   - **(c)** correcao de path de import quebrado (`@/script/Icon` para `@/scripts/Icon`);
   - **(d)** remocao de acoplamento a dominio Dental inexistente aqui (ex.: `FetchError`).
10. **Proibido**, sobre arquivo copiado: reescrever do zero, trocar estilo de import,
    renomear prop, alterar assinatura, remover funcao, "modernizar", "simplificar",
    reordenar o arquivo ou reformatar alem do que o Biome fizer.
11. Toda copia e **registrada** no relatorio com a linha `cp` literal executada. O
    `outcome-gate` compara destino e origem e imprime o numero de linhas divergentes, para
    que a conformidade seja medida e nao afirmada.

### R4. Manifesto de copia

12. Copiar, na forma de R3:

| Destino | Origem absoluta |
|---|---|
| `src/lib/utils.ts` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/lib/utils.ts` |
| `src/scripts/Icon.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/scripts/Icon.tsx` |
| `src/scripts/generateIcons.js` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/scripts/generateIcons.js` |
| `src/components/ui/Button.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/components/ui/Button.tsx` |
| `src/components/ui/Badge.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/components/ui/Badge.tsx` |
| `src/components/ui/Container.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/components/ui/Container.tsx` |
| `src/components/ui/accordion-primitive.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/components/ui/accordion-primitive.tsx` |
| `src/components/ui/accordion.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/components/ui/accordion.tsx` |
| `src/components/ui/FloatingLabelInput.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/components/ui/FloatingLabelInput.tsx` |
| `src/components/ui/DropInput.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/components/ui/DropInput.tsx` |
| `src/components/ui/Dropdown.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/components/ui/Dropdown.tsx` |
| `src/components/ui/LoadingState.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/components/ui/LoadingState.tsx` |
| `src/components/ui/ErrorState.tsx` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/components/ui/ErrorState.tsx` |
| `src/components/ui/Alerts.tsx` | `/home/fernando/devproj/Portal-Odontolife_Auclan-Design/src/components/ui/Alerts.tsx` |
| `src/components/ui/BackButton.tsx` | `/home/fernando/devproj/Portal-Odontolife_Auclan-Design/src/components/ui/BackButton.tsx` |
| `src/components/ui/Breadcrumbs.tsx` | `/home/fernando/devproj/Portal-Odontolife_Auclan-Design/src/components/ui/Breadcrumbs.tsx` |
| `src/components/ui/FaqItem.tsx` | `/home/fernando/devproj/Portal-Odontolife_Auclan-Design/src/components/ui/FaqItem.tsx` |
| `src/components/ui/RadioButton.tsx` | `/home/fernando/devproj/Portal-Odontolife_Auclan-Design/src/components/ui/RadioButton.tsx` |
| `src/hooks/shared/useModalControl.ts` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/hooks/shared/useModalControl.ts` |
| `src/hooks/shared/useAccordionControl.ts` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/hooks/shared/useAccordionControl.ts` |
| `src/hooks/shared/useResponsiveControl.ts` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/hooks/shared/useResponsiveControl.ts` |
| `src/hooks/useMediaQuery.ts` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/hooks/useMediaQuery.ts` |
| `src/hooks/useBodyScrollLock.ts` | `/home/fernando/devproj/Hotsite_DentalUNI_v0/src/hooks/useBodyScrollLock.ts` |

13. **Extraidos** de arquivo maior da origem, preservando as convencoes do arquivo irmao,
    porque nao existem como componente isolado la:
    - `src/components/ui/FloatingLabelTextarea.tsx`, do `<textarea>` em
      `Hotsite_DentalUNI_v0/src/components/PageHelp/FormHelp.tsx` linhas 66 a 81;
    - `src/components/ui/CheckboxField.tsx`, do `<input type="checkbox">` em
      `Hotsite_DentalUNI_v0/src/components/PageContratarPlano/StepA4-AccpetTerms.tsx`
      linhas 87 a 114.

14. **Autorais**, porque nao existe equivalente em nenhuma origem:
    `src/components/ui/Logo.tsx`, `src/components/ui/SectionHeader.tsx`,
    `src/lib/{project-disclosure,rate-limit,mailer,safe-url,csp}.ts`,
    `src/schemas/contact.schema.ts`, `src/utils/format.ts`, `src/proxy.ts`,
    `src/types/**`, `src/data/**`, `src/components/{layout,shared,Page*,forms}/**`,
    todas as rotas de `src/app/**`, `scripts/outcome-gate.ts`.

### R5. Scaffold

15. Estrutura identica a dos projetos de origem, conforme `AGENTS.md` secao 3.
16. Separacao de UI: `.tsx` carrega JSX, classe e handler fino; estado e orquestracao em
    `src/hooks/`; contrato em `src/types/`; copy em `src/data/`; schema em `src/schemas/`;
    dominio e infra em `src/lib/`; helper puro em `src/utils/`.
17. Barrel `index.ts` so em pasta de logica. Proibido barrel em pasta de componente.

### R6. Marca

18. `Logo.tsx`, unico componente de UI autoral. Espiral fechada de linha continua, geometria
    pura, traco uniforme em `currentColor`, sem gradiente e sem efeito. Variantes
    `horizontal`, `stacked` e `mark`. Proibida figuracao de cachorro, orelha, pata, focinho
    ou mascote.

### R7. Layout

19. `src/components/layout/`: `SkipLink`, `Nav`, `MobileMenu`, `Header`, `Footer`.
20. Menu com cinco itens: Inicio, Solucoes, Projetos, Sobre, Contato. `/precos` nao existe.
21. Skip link com "Pular para o conteudo principal", primeiro elemento focavel.
22. Marcos semanticos `header`, `nav`, `main id="conteudo"`, `footer`.

### R8. Home, onze secoes na ordem

23. `Hero`, `CredibilityStrip`, `FeaturedProjects`, `Services`, `WhyAydara`, `Problem`,
    `Engagement`, `TechnicalMethod`, `Faq`, `FinalCta`, mais o rodape do layout.
24. Servicos numerados `(001)` a `(004)` em `Fragment Mono`, cada um com o paragrafo
    "Quando..." e a lista "Aplicacoes", no ritmo medido da Insany.
25. FAQ com as catorze perguntas no acordeao copiado, acessivel por teclado.
26. Secao de depoimento **nao existe**. Secao de contador numerico **nao existe**.
27. Alternancia de blocos claro e escuro como pontuacao. Nao e dark theme.

### R9. Projetos e trava de sigilo

28. `src/lib/project-disclosure.ts` exporta `resolveProjectDisclosure(project): SafeProject`.
    Se `disclosure !== "public"` **ou** `authorizationOnFile !== true`, remove `clientName`
    e `clientLogo` e descarta toda `media` com `showsClientBrand === true`.
29. `SafeProject` **nao declara** `clientName` nem `clientLogo`. `ProjectCard` e
    `ProjectDetail` so aceitam `SafeProject`, o que torna vazamento de marca erro de
    compilacao.
30. `/projetos` lista os oito. `/projetos/[slug]` com `generateStaticParams`; slug
    desconhecido chama `notFound()`.

### R10. Solucoes

31. `/solucoes` indexa as quatro frentes. `/solucoes/[slug]` com `generateStaticParams` sobre
    `sites`, `sistemas`, `modernizacao`, `automacoes`, num unico template parametrizado de
    oito partes: hero, aplicacoes, incluso, nao incluso, blocos extras, sinais, modelos de
    contratacao, projetos da frente e CTA.
32. Blocos exclusivos ("Sobre aplicacao mobile", "Comeca sempre pelo diagnostico", "Nosso
    principio") modelados como `extraBlocks` tipados em `src/data/services.ts`, nunca como
    condicional por slug na UI.

### R11. Formulario e endpoint

33. `src/schemas/contact.schema.ts`: `shortContactSchema` e `longContactSchema`, ambos
    `.strict()`, honeypot `website` (string vazia obrigatoria) e `startedAt` (epoch; envio
    abaixo de 3 segundos recusado).
34. `src/lib/rate-limit.ts`: janela deslizante em memoria por IP, teto de 5 por 10 minutos,
    429 com `Retry-After`.
35. `src/app/api/contato/route.ts`: `POST`, corpo validado, 400 com mapa de erro por campo,
    429 no limite, 500 controlado. Sem CAPTCHA de terceiro.
36. `src/lib/mailer.ts`: envio real so com `CONTACT_SMTP_URL` e `CONTACT_TO`; sem eles,
    log estruturado e `{ delivered: false, reason: "not_configured" }`, com 200 na resposta.
37. `ShortForm` e `LongForm` montam os componentes copiados com `react-hook-form` mais
    `zodResolver`. Logica em `src/hooks/PageContato/useContactFormLogic.ts`.
38. Acessibilidade: rotulo associado, `aria-invalid`, erro ligado por `aria-describedby`,
    `role="status"` no sucesso e `role="alert"` no erro.

### R12. SEO

39. `src/data/seo.ts` com os metadados literais da secao 7 de `CONTEUDO-SITE.md`.
40. `metadata` por rota, `metadataBase`, canonica, Open Graph e Twitter card.
41. `src/app/opengraph-image.tsx` por `ImageResponse`.
42. `src/app/sitemap.ts` e `src/app/robots.ts` com as onze rotas.
43. JSON-LD de `Organization` no layout e de `Service` por pagina de solucao, com nonce.

### R13. Seguranca

44. `src/proxy.ts` gera nonce por requisicao e emite CSP com
    `script-src 'self' 'nonce-<n>' 'strict-dynamic'`, `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data:`, `font-src 'self'`, `connect-src 'self'`,
    `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, `object-src 'none'`.
45. `next.config.ts` emite HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy` e
    `Permissions-Policy`.
46. `src/lib/safe-url.ts` bloqueia esquema fora de `https:` e host privado, contra SSRF.

### R14. Erros

47. `src/app/not-found.tsx` e `src/app/error.tsx` com os textos literais da secao 8.

### R15. Portao de resultado

48. `scripts/outcome-gate.ts`, por `bun scripts/outcome-gate.ts`, mede e imprime:
    - **conformidade de copia**: para cada linha do manifesto R4, `diff` contra a origem com
      contagem de linhas divergentes e veredito por arquivo;
    - **trava de sigilo**: antes e depois em fixture `public + autorizado` e `anonymized`;
    - **contagens**: rotas, projetos, servicos, FAQ, modelos;
    - **proibicoes duras**: varredura de travessao, ancora de preco e placeholder em `src/`.

## FILES INVOLVED

```text
COPY    ver manifesto R4 (23 arquivos)
EXTRACT src/components/ui/{FloatingLabelTextarea,CheckboxField}.tsx
CREATE  package.json, tsconfig.json, next.config.ts, biome.json, postcss.config.js,
        tailwind.config.ts, .gitignore, .env.example
CREATE  src/app/{layout,page,not-found,error,sitemap,robots,opengraph-image}.tsx|ts
CREATE  src/app/globals.css
CREATE  src/app/solucoes/page.tsx, src/app/solucoes/[slug]/page.tsx
CREATE  src/app/projetos/page.tsx, src/app/projetos/[slug]/page.tsx
CREATE  src/app/sobre/page.tsx, src/app/contato/page.tsx
CREATE  src/app/legal/{privacidade,termos}/page.tsx
CREATE  src/app/api/contato/route.ts
CREATE  src/proxy.ts
CREATE  src/components/ui/{Logo,SectionHeader}.tsx
CREATE  src/components/layout/{SkipLink,Nav,MobileMenu,Header,Footer}.tsx
CREATE  src/components/PageHome/{Hero,CredibilityStrip,FeaturedProjects,Services,
        WhyAydara,Problem,Engagement,TechnicalMethod,Faq,FinalCta}.tsx
CREATE  src/components/PageSolucoes/{SolutionHero,ApplicationsGrid,IncludedList,
        NotIncludedList,ExtraBlock,SignalsList,SolutionCard}.tsx
CREATE  src/components/PageProjetos/{ProjectCard,ProjectGrid,ProjectDetail}.tsx
CREATE  src/components/PageSobre/AboutBlock.tsx
CREATE  src/components/PageContato/ContactChannels.tsx
CREATE  src/components/PageLegal/LegalSection.tsx
CREATE  src/components/shared/{FaqList,CtaBlock,EngagementCard,ServiceBlock}.tsx
CREATE  src/components/forms/{ShortForm,LongForm}.tsx
CREATE  src/data/{site-config,nav-config,services,projects,faq,engagement-models,legal,
        seo,ui-strings,index}.ts
CREATE  src/data/PageHome/{hero,credibility,why-aydara,problem,technical-method,final-cta}.ts
CREATE  src/data/PageSobre/about.ts, src/data/PageContato/contact-form.ts
CREATE  src/hooks/{index.ts}, src/hooks/shared/index.ts,
        src/hooks/PageHome/useFaqLogic.ts, src/hooks/PageContato/useContactFormLogic.ts
CREATE  src/lib/{project-disclosure,rate-limit,mailer,safe-url,csp,index}.ts
CREATE  src/schemas/{contact.schema,index}.ts
CREATE  src/types/*.types.ts + index.ts
CREATE  src/utils/{format,index}.ts
CREATE  public/assets/icons/*.svg
CREATE  scripts/outcome-gate.ts
```

## RESTRICTIONS

1. **Copiar, nunca reescrever.** Todo arquivo do manifesto R4 entra por `cp`. Diff so nas
   quatro categorias de R3.9. Violacao repete a ISSUE_001.
2. **Scaffold identico** ao dos projetos de origem. Nenhuma pasta inventada.
3. **Estilo visual da Insany** apenas no que C2 delimita. Nenhum conteudo, texto, imagem,
   codigo ou marca da Insany.
4. **Paleta e marca sao da Aydara**, invariante 13 do `AGENTS.md`.
5. Toda a estilizacao em `tailwind.config.ts`. `globals.css` so resets.
6. Bun como gerenciador, Biome como qualidade. Sem npm, yarn, ESLint, Prettier.
7. Nenhuma biblioteca externa de UI: sem shadcn, Radix, MUI, Headless UI.
8. Nenhum preco, faixa, "a partir de" ou ancora comercial. `/precos` nao existe.
9. Nenhum depoimento. Nenhum contador de anos, projetos ou satisfacao.
10. Nenhum logotipo nem nome de cliente.
11. Nenhum travessao em qualquer texto do site.
12. Nenhum placeholder nem lorem ipsum.
13. Nenhuma figuracao de cachorro, mascote ou animal no simbolo.
14. `bun run dev` e `bun run build` proibidos ao agente.
15. Nenhum comando git de escrita.
16. Nenhuma reducao de escopo: onze rotas, onze secoes de home, oito projetos, catorze
    perguntas, completos.

## EXPECTED DELIVERY

- Onze rotas construidas, alimentadas por `src/data/`.
- 23 arquivos copiados com conformidade **medida** pelo `outcome-gate`, nao afirmada.
- Sistema visual Insany com paleta Aydara, inteiro em `tailwind.config.ts`.
- Trava de sigilo verificavel por execucao.
- `bun run typecheck` PASS, `bun run lint` PASS.
- `bun scripts/outcome-gate.ts` com saida literal no relatorio.
- PARADA UNICA com typecheck, lint, portao, lista de rotas, confirmacao de proibicoes e
  pendencias.

## VERIFICATION

```bash
bun run typecheck
bun run lint
bun scripts/outcome-gate.ts
```
