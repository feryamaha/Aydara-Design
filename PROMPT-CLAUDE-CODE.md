# Prompt para o Claude Code: refatoracao do projeto Aydara

Este projeto Aydara ja existe em Next.js (App Router, React, TypeScript, Tailwind, Bun, Biome). O conteudo antigo foi apagado porque estava obsoleto. O conteudo novo foi redesenhado pelo Claude Design e esta em `/home/fernando/devproj/Aydara - Design & Tecnologia/claude-design-nova-ui-aydara/`, em HTML e CSS. Essa pasta e a **fonte de verdade de tudo**: UI, copy, estilizacao, motion, hierarquia, tom de texto, tudo. Agora precisa destilar esse conteudo e recriar as paginas usando React, Next.js, TypeScript e Tailwind.

O projeto `/home/fernando/devproj/Dashboard-DentalUNI` e **referencia de consumo de componentes e arquitetura limpa** (UI separation). Os componentes reutilizaveis ja foram copiados de la para `src/components/ui/` do Aydara.

## Regras nao negociaveis

1. **100% Tailwind.** Nenhum `style={{...}}` inline novo. Toda cor, espaçamento, tipografia e animacao usa classes utilitarias do `tailwind.config.ts` (estenda o config quando faltar um token, nao escreva CSS solto). `globals.css` e apenas para resets necessarios.
2. **Fonte de verdade unica.** A pasta `claude-design-nova-ui-aydara/` e a fonte de verdade para UI, copy, estilizacao, motion e hierarquia. O que esta la e o que deve ser construido. Nao invente copy, nao reescreva texto, nao altere tom. Destile o HTML/CSS para React/TypeScript/Tailwind mantendo o conteudo exatamente como esta.
3. **Arquitetura limpa: UI separation.** O Dashboard DentalUNI e a referencia de arquitetura. O projeto Aydara ja possui componentes reutilizaveis copiados do DentalUNI em `src/components/ui/`, com seus hooks em `src/hooks/shared/` e tipos em `src/types/components/`. Use essa arquitetura. A regra e:
   - **UI (`src/components/ui/`)**: JSX + classes Tailwind + condicionais visuais + handlers que delegam para hooks. Podem ter `useState` local puramente visual (ex.: menu aberto).
   - **Hooks (`src/hooks/`)**: estado, efeitos, orquestracao. Nada de `useState`/`useEffect` fora de `ui/` e `layout/`.
   - **Types (`src/types/`)**: contratos TypeScript. Nunca definir tipos de dominio so dentro do componente.
   - **Data (`src/data/`)**: dados estaticos, copy, configuracoes. Nada de dado inline no componente.
   - **Utils (`src/utils/`)**: funcoes puras sem dominio.
   - **Lib (`src/lib/`)**: logica de dominio, helpers, infraestrutura.
   - **Proibido `any`**: tipagem explicita sempre.
4. **Nao recrie o repositorio.** Edite os arquivos existentes. Mantenha rotas e estrutura de pastas atuais.
5. **Nao reescreva componentes que existem.** Os componentes em `src/components/ui/` vieram do Dashboard DentalUNI por copia literal. Reuse-os, nao reinvente.

## Componentes UI ja disponiveis em `src/components/ui/`

Os seguintes componentes ja foram copiados do Dashboard DentalUNI e estao prontos para reutilizacao:

- **Button.tsx**: 6 variants (primary, primary-icon, secondary, tertiary, link, btn-slider), 4 sizes (sm, md, lg, default), 6 backgrounds, suporte a icones com posicionamento, auto-icone, hover/disabled states, integracao com `next/link`. Hook: `useButton` em `src/hooks/shared/useButton.hook.ts`. Tipos: `src/types/components/button.types.ts`.
- **Badge.tsx**: 7 variants (default, light, success, info, warning, danger, number), estados disabled. Tipos: `src/types/components/badge.types.ts`.
- **Container.tsx**: layout responsivo com padding configuravel e max-width. Tipos: `src/types/components/container.types.ts`.
- **Breadcrumbs.tsx**: trilha de navegacao com modo mobile e truncamento. Tipos: `src/types/components/breadcrumbs.types.ts`.
- **Dropdown.tsx**: trigger personalizado, menu items, keyboard navigation (arrows, enter, escape), ARIA attributes. Hook: `useDropdownMenu`. Tipos: `src/types/components/dropdown.types.ts`.
- **FloatingLabelInput.tsx**: floating label com animacao, estados focus/blur/error/disabled. Hook: `useFloatingLabelInput`. Tipos: `src/types/components/floating-label-input.types.ts`.
- **DropInput.tsx**: drag and drop de arquivos, click to upload, validacao de tipos/tamanho. Hook: `useDropInput`. Tipos: `src/types/components/drop-input.types.ts`.
- **FaqItem.tsx**: accordion expand/collapse com icone animado, ARIA attributes.
- **LoadingState.tsx**: skeleton loading com pulse, tamanhos sm/md/lg, tipos text/card/list.
- **MarkdownContent.tsx**: renderizacao de markdown.
- **RadioButton.tsx**: radio button com estados visuais.
- **Tab.tsx**: sistema de abas com active state e keyboard navigation.
- **Tooltip.tsx**: tooltip com posicionamento.

Hooks perifericos ja copiados em `src/hooks/shared/`:
- `useButton.hook.ts`, `useBreakpoint.hook.ts`, `useDropInput.hook.ts`, `useDropdownMenu.hook.ts`, `useFloatingLabelInput.hook.ts`, `useHasMounted.hook.ts`, `useKeyboardAccessibility.hook.ts`

Utils ja copiados em `src/utils/`:
- `input-mask.helpers.ts`, `react-hook-form-error-message.helpers.ts`

## Sistema de icones

O projeto usa um sistema de icones em `src/scripts/`:
- **`Icon.tsx`**: componente que recebe `name` e renderiza o icone correspondente.
- **`IconsList.tsx`**: arquivo gerado pelo script `generateIcons.js` que converte SVGs de `public/assets/icons/` em props reutilizaveis. **PROIBIDO FABRICAR SVG PATH EM IconsList.tsx.** Se faltar um icone, copie o SVG do Dashboard DentalUNI (`/home/fernando/devproj/Dashboard-DentalUNI/public/assets/icons/`) para `public/assets/icons/` e execute `node src/scripts/generateIcons.js` para regerar o `IconsList.tsx`.
- **`info.md`**: instrucoes em `src/scripts/info.md`.

## Nova paleta de cores: transpor para `tailwind.config.ts`

A paleta atual do Aydara usa acento ruivo (`#C25A2C`) como `primary`. O Claude Design fez uma nova paleta no prototipo HTML/CSS. Transponha para o `tailwind.config.ts`:

**Substituir o scale `primary`** (azul-cobalto, acento principal: links, CTAs, numeros, icones de destaque):

```ts
primary: {
  25:  "#F2F5FE",
  50:  "#E4EBFD",
  100: "#C2D2FA",
  200: "#95AFF6",
  300: "#6488F0",
  400: "#3D66EB",
  500: "#2547E0",
  600: "#1D39C4",
  700: "#182E9C",
  800: "#132377",
  900: "#0E1854",
  950: "#080D30",
},
```

**Mudancas adicionais no config:**
- Alias `accent`: trocar de `"#C25A2C"` para `"#2547E0"`.
- Adicionar alias novo `black: "#121110"` (fundo escuro mais quente que `#000000`, usado em hero, footer, blocos de CTA). Nao trocar os neutros existentes (`neutral.*`, `base`, `surface`, `line`, `ink`, `ink2`).
- `boxShadow.focus`: atualizar de `rgba(194,90,44,0.35)` para `rgba(37,71,224,0.35)`.
- Manter `accent2` (verde-azulado `#1F5F5B`) como esta: vira o acento secundario, usado em badges e tags (ex.: "Exclusivo Aydara").

**Cores extraidas do prototipo HTML/CSS (fonte de verdade):**
- Fundo base: `#FAF8F5` (ja existe como `base`)
- Superficie: `#F0EBE4` (ja existe como `surface`)
- Tinta: `#1A1815` (ja existe como `ink`)
- Tinta secundaria: `#5F5850` (ja existe como `ink2`)
- Linha: `#E0D9CF` (ja existe como `line`)
- Fundo escuro: `#121110` (novo alias `black`)
- Acento primario: `#2547E0` (novo `primary`)
- Acento primario hover: `#1D39C4` (`primary-600`)
- Acento secundario: `#1F5F5B` (ja existe como `accent2`)
- Texto footer: `#ABA093`, `#6E6459`
- Borda footer escuro: `#292520`, `#3C3830`
- Card claro: `#FDFCFA` (`neutral-25`)
- Selection: `#1A1815` bg com `#FAF8F5` texto
- Badge "Exclusivo Aydara": bg `#E2F0EF` (`accent2-50`), border `#97C6C2` (`accent2-200`), texto `#1F5F5B` (`accent2-500`)

**Regra de uso:** no maximo dois fundos por pagina (`base` claro e `black` escuro). Nunca os dois sem uma secao `surface` de respiro entre eles.

## Nova marca: logo e favicon

Os arquivos `aydara-logo-black.png`, `aydara-logo-white.png`, `aydara-favicon-black.png` e `aydara-favicon-white.png` (pasta `assets/` do prototipo) substituem `public/assets/img/brand-logo-*.png` e o favicon atual. O simbolo e um losango geometrico abstrato com um recorte circular no topo, sem relacao com nenhuma marca de terceiros.

- Copie os 4 PNGs para `public/assets/img/` no repo real.
- `Header.tsx`: troque a logo atual pela nova (`aydara-logo-black.png`), altura ~30px. **Remova** o texto "Design & Tecnologia" ao lado da logo: o novo arquivo ja traz o wordmark completo embutido na imagem.
- `Footer.tsx`: troque pela versao branca (`aydara-logo-white.png`).
- Favicon: gere `app/icon.png` (Next.js App Router aceita PNG direto) a partir de `aydara-favicon-black.png`; adicione `app/icon-dark.png` com `aydara-favicon-white.png` para dark mode do SO via metadata `icons`.

## Motion system

O prototipo em `claude-design-nova-ui-aydara/` e a fonte de verdade para o motion system. Estenda com Framer Motion (ja e dependencia do projeto), nao com CSS solto:

- **Scroll reveal com stagger real**: cada card/linha dentro de uma secao com seu proprio delay, disparado por `whileInView` + `variants` com `staggerChildren`, roda por um hook `useSectionReveal()` reaproveitavel entre todas as secoes da Home.
- **Cursor de destaque**: dot de 10px (`primary-500`) que segue o mouse e cresce para ~34px com fundo `primary-500/20` sobre `a`/`button`. Componente global client-only montado em `layout.tsx`.
- **Botoes magneticos**: CTAs primarios seguem o cursor num raio curto (`translate` proporcional a distancia do centro, ~0.25 a 0.35x, reset no `mouseleave`). Hook `useMagnetic()` aplicado em `Button.tsx` quando `variant="primary"`.
- **Header que "respira"**: reduz de 84px para 64px e aumenta opacidade do blur/borda apos 24px de scroll: `useState` + listener de `scroll` em `Header.tsx`.
- **FAQ com grid animado**: accordion via `grid-template-rows: 0fr` para `1fr` com transicao, mais leve que medir `scrollHeight`.
- Respeitar `prefers-reduced-motion` em todos os hooks novos (Framer Motion: `useReducedMotion()`).

## Tratamento visual por secao (Home)

A ordem e hierarquia estao no prototipo. Destile do HTML/CSS para React/Tailwind mantendo exatamente o que esta la:

- **Hero**: video de fundo mantido (`movie-2.mp4`), overlay diagonal sutil atras do gradiente escuro existente. Titulo e copy exatamente como no prototipo.
- **Services**: lista editorial full-width numerada `(001)` a `(004)`, nao cards em grid. Seta que anima ao hover da linha inteira. Copy e tags exatamente como no prototipo.
- **WhyAydara**: 3 cards com tag `Na pratica, Tempo/Risco/Entrega`, lift de 6px + borda `primary-500` no hover. Copy exatamente como no prototipo.
- **Problem**: fundo `black` novo, diferenciais com icone de check em `primary-500`. Copy exatamente como no prototipo.
- **Engagement**: 3 modelos lado a lado, badge "Exclusivo Aydara" em `accent2` no card de Extensao de time. Copy exatamente como no prototipo.
- **TechnicalMethod**: grid de 3 colunas com divisores `line`, numero mono em `primary-500`. Copy exatamente como no prototipo.
- **FinalCta**: bloco `black`, CTA branco sobre escuro (contraste invertido do resto do site). Copy exatamente como no prototipo.

## Copy

A pasta `claude-design-nova-ui-aydara/` e a fonte de verdade para todo o conteudo de copy. Use o texto exatamente como esta nos arquivos HTML do prototipo. Nao reescreva, nao altere tom, nao encurte, nao alongue. Destile o HTML para React/TypeScript mantendo o conteudo literal. Os arquivos de `src/data/` e `Feature-Documentation/CONTEUDO-SITE.md` devem ser atualizados para refletir a copy do prototipo, nao o contrario.

## Referencia viva

O prototipo navegavel em `claude-design-nova-ui-aydara/` com todas as paginas (`Home`, `Solucoes`, `Projetos`, `Sobre`, `Contato`, `Legal`) e a **fonte de verdade de tudo**: UI, copy, estilizacao, motion, hierarquia, tom. Destile tudo de la para React/TypeScript/Tailwind. O Dashboard DentalUNI e apenas referencia de arquitetura (UI separation) e componentes reutilizaveis.

## Workflow

Utilize o workflow automatico de desenvolvimento (SDD pipeline). Ele possui todas as instrucoes necessarias para esse desenvolvimento.
