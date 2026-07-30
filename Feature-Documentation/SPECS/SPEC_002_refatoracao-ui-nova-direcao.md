# SPEC_002: Refatoracao de UI para a nova direcao do Claude Design

> Faixa: **PROFUNDA** (`nemesis-request-triage.md`). Motivo: reconstroi a superficie
> inteira do site, toca superficie sensivel (`src/app/api/contato/**`, `src/proxy.ts`,
> `next.config.ts`, trava de sigilo do componente de projeto) e altera integralmente o
> que o usuario final enxerga.
>
> Data: 30 de julho de 2026. Branch de origem: `main`.

---

## 1. POSTURA OBSERVADA (lei F1)

Declarada por comando nesta sessao, nao por suposicao.

```
$ git branch --show-current
main

$ git status --short | wc -l
164
```

As 164 entradas sao **deletions** (` D `) de arquivos rastreados em `HEAD`. O estado real
do disco divergiu do que o pedido pressupoe, e essa divergencia e material.

### 1.1 O que existe no disco

| Caminho | Estado |
|---|---|
| `tailwind.config.ts`, `next.config.ts`, `tsconfig.json`, `postcss.config.js`, `biome.json`, `package.json` | presentes |
| `src/components/ui/` | 12 componentes copiados do Dashboard DentalUNI |
| `src/hooks/shared/` | 7 hooks copiados |
| `src/types/components/` | 13 arquivos de tipo copiados |
| `src/utils/` | 2 helpers copiados |
| `src/scripts/` | `Icon.tsx`, `generateIcons.js`, `info.md` |
| `claude-design-nova-ui-aydara/` | prototipo, fonte de verdade |

### 1.2 O que NAO existe no disco (deletado, presente em `HEAD`)

```
src/app/**            (18 arquivos: todas as rotas, layout, globals.css, sitemap, robots)
src/components/PageHome/**, PageProjetos/**, PageSolucoes/**, PageLegal/**,
  PageContato/**, layout/**, forms/**, shared/**
src/data/**           (14 arquivos)
src/hooks/PageHome/**, PageContato/**, e 5 hooks de raiz
src/lib/**            (6 arquivos: csp, mailer, rate-limit, safe-url, project-disclosure, utils)
src/schemas/**        (contact.schema.ts)
src/types/**          (5 arquivos de dominio: project, service, content, contact, component)
src/scripts/IconsList.tsx
src/proxy.ts
public/**             (21 icones SVG, 2 logos, 4 videos, favicon)
Feature-Documentation/CONTEUDO-SITE.md
```

### 1.3 Consequencia para o escopo

O pedido diz "nao recrie o repositorio, edite os arquivos existentes, mantenha rotas e
estrutura de pastas atuais". Os arquivos de pagina **nao existem no disco**, logo "editar"
nao e literalmente executavel. A leitura fiel do pedido, e a que esta SPEC adota:

```
recriar nos MESMOS caminhos, com as MESMAS rotas e a MESMA arquitetura de pastas
```

Nenhuma rota nova, nenhuma pasta nova de arquitetura, nenhum renomeamento. A estrutura
alvo e a da secao 3 do `AGENTS.md`, identica a de `HEAD`.

**Infraestrutura nao visual e restaurada literalmente de `HEAD`, nao reinventada.** Os
arquivos de `src/lib/`, `src/schemas/`, `src/proxy.ts`, `src/types/` de dominio e os
binarios de `public/` sao conteudo rastreado, verificado nesta sessao por leitura. A
restauracao usa `git show HEAD:<path> > <path>`, que e **leitura** do objeto git mais
escrita de arquivo comum. Nenhum comando git de escrita e executado (regra 5 do perfil,
invariante 2 do `AGENTS.md`).

---

## 2. FONTE DE VERDADE

`claude-design-nova-ui-aydara/` e a fonte de verdade de UI, copy, estilizacao, motion e
hierarquia. Arquivos lidos integralmente nesta sessao:

| Arquivo | Linhas | Papel |
|---|---:|---|
| `Home-standalone-src.dc.html` | 542 | Home completa com Header e Footer embutidos, logica de motion |
| `Home.dc.html` | 402 | Home com Header e Footer importados |
| `Header.dc.html` | 102 | Header com estado de scroll e menu mobile |
| `Footer.dc.html` | 104 | Footer escuro em 3 colunas |
| `Solucoes.dc.html` | 162 | Indice das 4 frentes e detalhe de cada uma |
| `Projetos.dc.html` | 146 | Grade de 8 projetos e detalhe |
| `Sobre.dc.html` | 74 | 5 blocos editoriais e CTA |
| `Contato.dc.html` | 113 | Formulario longo, canais alternativos, estado enviado |
| `Legal.dc.html` | 83 | Privacidade e termos |

O Dashboard DentalUNI e referencia **apenas** de arquitetura (UI separation) e de
componentes reutilizaveis. Nada de paleta, marca ou conteudo da Dental entra.

---

## 3. CONFLITOS MATERIAIS E RESOLUCAO

Registrados porque alteram o resultado, e a decisao precisa ficar rastreavel.

### C1: travessao no prototipo contra invariante 10 do `AGENTS.md`

**Evidencia observada.** O prototipo contem 14 travessoes em texto de copy:

```
Home.dc.html: 6      Projetos.dc.html: 4     Sobre.dc.html: 2
Solucoes.dc.html: 1  Contato.dc.html: 1      Legal/Header/Footer: 0
```

**Conflito.** O pedido manda manter a copy literal. O `AGENTS.md` invariante 10 e a
`nemesis-documentation-style.md` regra 1 proibem travessao em qualquer texto do site, e
sao lei dura do produto.

**Resolucao (R-C1).** A **redacao permanece identica palavra por palavra**. Somente o
sinal de pontuacao muda, conforme a regra 1 da propria regra de estilo, que manda usar
virgula, dois-pontos ou parenteses. Nenhuma palavra e adicionada, removida ou trocada. As
14 substituicoes ficam listadas na secao 9 para auditoria linha a linha.

### C2: componentes copiados referenciam tokens Tailwind inexistentes

**Evidencia observada.** Varredura em `src/components/ui/` e `src/hooks/shared/`:

```
$ grep -ohE '\b(bg|text|border|ring)-(secondary|stroke|danger|redSTD)[a-zA-Z0-9-]*' -r src/components/ui src/hooks | sort -u
bg-secondary-0    bg-secondary-100   bg-secondary-200   bg-secondary-25
border-stroke-100 border-stroke-200  border-secondary-100
text-secondary-200 text-secondary-400 text-secondary-500 text-secondary-800 text-secondary-950
border-redSTD     text-redSTD
bg-danger-secondary-bg  bg-danger-secondary-hover-bg
border-danger-secondary-border  border-danger-secondary-hover-border
text-danger-secondary-text  text-danger-secondary-hover-text
text-danger-tertiary-text   text-danger-tertiary-hover-text
```

Nenhum desses escopos existe em `tailwind.config.ts`. Sao tokens do Dashboard DentalUNI.
O Tailwind nao emite erro para classe desconhecida: ela simplesmente nao gera CSS, e o
componente renderiza sem cor de fundo, sem borda e sem cor de texto.

**Resolucao (R-C2).** Os componentes copiados **nao sao editados** (invariante do
`AGENTS.md` secao 10, ultima linha). A correcao vai no `tailwind.config.ts`, exatamente
como manda a regra 1 do pedido: "estenda o config quando faltar um token". Entra uma
camada de compatibilidade mapeando os tokens da Dental sobre a paleta Aydara.

### C3: nenhuma variante de `Button.tsx` corresponde ao CTA do prototipo

**Evidencia observada.** O CTA do prototipo e pilula de tinta:
`background:#1A1815; color:#FAF8F5; border-radius:50px; font-weight:600`, hover
`background:#2547E0`. As variantes existentes de `Button.tsx` sao `rounded-md`, fundo
`primary-600`, e nenhuma e pilula.

**Resolucao (R-C3).** Duas variantes **novas e aditivas** entram em
`button.types.ts` e em `Button.tsx`, sem tocar em nenhuma variante existente:
`pill` (tinta sobre claro) e `pill-invert` (claro sobre escuro, para o bloco `black`).
Adicionar ramo novo nao e reescrever componente.

### C4: `generateIcons.js` escreve no caminho errado

**Evidencia observada.** `src/scripts/generateIcons.js:6` grava em
`src/script/IconsList.tsx` (singular). `src/scripts/Icon.tsx:3` importa de
`./IconsList`, ou seja `src/scripts/IconsList.tsx` (plural).

**Resolucao (R-C4).** Corrigir `outputFile` para `src/scripts/IconsList.tsx`. E correcao
de path inexistente, permitida sem nova consulta pela `scope-integrity.md`. O
`IconsList.tsx` continua sendo **gerado pelo script**, nunca fabricado
(`src/scripts/info.md`).

### C5: video do hero contra placeholder do prototipo

**Evidencia observada.** O prototipo desenha o hero com listras diagonais e a etiqueta
"video de fundo, reel de projetos em loop", ou seja um substituto visual. O pedido diz
literalmente "video de fundo mantido (`movie-2.mp4`)". `public/assets/movie/movie-2.mp4`
esta deletado no disco e presente em `HEAD`.

**Resolucao (R-C5).** O pedido explicito prevalece sobre o placeholder. O hero recebe o
video restaurado de `HEAD`, mais a sobreposicao diagonal e o gradiente escuro do
prototipo, nessa ordem de camadas.

### C6: prototipo usa estado local onde o repositorio tem rotas reais

**Evidencia observada.** `Solucoes.dc.html`, `Projetos.dc.html` e `Legal.dc.html`
alternam indice e detalhe por `this.setState({ selected })`, porque o prototipo e uma
pagina unica por arquivo.

**Resolucao (R-C6).** A regra 4 do pedido manda manter as rotas atuais. O detalhe entra
como rota real, com a copy e o tratamento visual do prototipo:
`/solucoes/[slug]`, `/projetos/[slug]`, `/legal/privacidade`, `/legal/termos`.
Os slugs das 4 frentes e dos 8 projetos sao os de `HEAD`, verificados nesta sessao, e
mapeiam 1 para 1 e na mesma ordem com os dados do prototipo.

### C7: "o que nao entra" prometido pela copy e ausente do prototipo

**Evidencia observada.** `Solucoes.dc.html:22` promete que cada frente detalha "o que
entra, o que nao entra e os sinais". O detalhe do prototipo renderiza tres blocos:
Aplicacoes, O que esta incluso, Sinais. O bloco de "o que nao entra" nao existe.

**Resolucao (R-C7).** O bloco entra na pagina de detalhe, no mesmo padrao visual dos
outros tres, alimentado por `detail.notIncluded` de `HEAD`. Manter a promessa da propria
copy do prototipo e o unico desfecho que deixa a pagina coerente. **Decisao sinalizada no
relatorio para o Fernando poder cortar**, porque adiciona um bloco que o prototipo nao
desenha.

---

## 4. REQUISITOS

### Grupo A: design tokens

- **R1.** Substituir o scale `primary` de `tailwind.config.ts` pelo azul-cobalto de 12
  degraus (`25` a `950`) exatamente como especificado no pedido.
- **R2.** Atualizar o alias `accent` de `#C25A2C` para `#2547E0`.
- **R3.** Adicionar o alias `black: "#121110"`.
- **R4.** Atualizar `boxShadow.focus` para `0 0 0 3px rgba(37,71,224,0.35)`.
- **R5.** Preservar sem alteracao: `neutral.*`, `accent2.*`, `base`, `surface`, `line`,
  `ink`, `ink2`, `auxiliary.*`.
- **R6.** Adicionar a camada de compatibilidade da R-C2, mapeando os tokens da Dental
  sobre a paleta Aydara: `secondary.*` sobre os neutros, `stroke.*` sobre `line` e
  vizinhos, `redSTD` sobre `auxiliary.danger.default`, `danger-secondary-*` e
  `danger-tertiary-*` sobre `auxiliary.danger.*`, `accent.default` sobre o acento.
- **R7.** Nenhum `style={{...}}` inline novo em nenhum arquivo de produto. Toda cor,
  espacamento, tipografia e animacao sai de classe utilitaria. Token que falte entra no
  config.
- **R8.** Regra de uso de fundo: no maximo dois fundos por pagina (`base` e `black`),
  nunca os dois em sequencia sem uma secao `surface` de respiro.

### Grupo B: marca

- **R9.** Copiar os 4 PNGs de `claude-design-nova-ui-aydara/assets/` para
  `public/assets/img/`.
- **R10.** `Header.tsx` usa `aydara-logo-black.png` com altura de 30px, **sem** o texto
  "Design & Tecnologia" ao lado, porque o wordmark ja esta na imagem.
- **R11.** `Footer.tsx` usa `aydara-logo-white.png` com altura de 34px.
- **R12.** `src/app/icon.png` a partir de `aydara-favicon-black.png` e
  `src/app/icon-dark.png` a partir de `aydara-favicon-white.png`, com as duas entradas
  declaradas em `metadata.icons` por esquema de cor.

### Grupo C: motion system (Framer Motion, ja em `package.json` na versao `^12.43.0`)

- **R13.** Hook `useSectionReveal()` reaproveitavel, com `whileInView`, `variants` e
  `staggerChildren`, replicando o padrao medido do prototipo: deslocamento de 22px no
  eixo Y, duracao de 0,7s, curva `cubic-bezier(0.16,1,0.3,1)`, incremento de 90ms por
  indice, disparo em 15% de intersecao, uma vez so.
- **R14.** Cursor de destaque: ponto de 10px em `primary-500` que segue o mouse e cresce
  para 34px com fundo `primary-500/20` sobre `a` e `button`. Componente global client-only
  montado em `layout.tsx`.
- **R15.** Hook `useMagnetic()`: deslocamento de 0,25x no eixo X e 0,35x no eixo Y a
  partir do centro, reset no `mouseleave`. Aplicado nos CTAs primarios.
- **R16.** Header que respira: 84px em repouso, 64px apos 24px de scroll, com aumento de
  opacidade do fundo (0,85 para 0,92) e da borda.
- **R17.** FAQ por grid animado: `grid-template-rows` de `0fr` para `1fr`, transicao de
  0,4s, icone `+` que rotaciona 45 graus.
- **R18.** Todos os hooks novos respeitam `prefers-reduced-motion` via `useReducedMotion()`
  do Framer Motion.

### Grupo D: Home, secao por secao

Ordem do prototipo, mantida: Hero, Services, WhyAydara, Problem, Engagement,
TechnicalMethod, Faq, FinalCta.

- **R19. Hero.** Cartao de raio 14px sobre `base`, fundo `black`, altura minima de 640px,
  video `movie-2.mp4` de fundo, sobreposicao diagonal e gradiente escuro. Etiqueta mono no
  topo, `h1` em duas linhas, regua em gradiente, paragrafo de apoio, cartao claro lateral
  com CTA magnetico, linha mono de localizacao a direita.
- **R20. Services.** Lista editorial full-width, nao grade de cartoes. Quatro linhas
  numeradas `(001)` a `(004)`, separadas por `border-top` em `line`, com seta `↗` que muda
  para `primary-500` e desloca 3px no hover da linha inteira. Cada linha tem titulo,
  paragrafo e etiquetas.
- **R21. WhyAydara.** Fundo `surface`. Tres cartoes `neutral-25` com etiqueta mono
  "Na pratica, Tempo/Risco/Entrega" em `primary-500`, elevacao de 6px e borda
  `primary-500` no hover.
- **R22. Problem.** Fundo `black`. Grade de 2 colunas: titulo mais paragrafo a esquerda,
  4 diferenciais com icone de check em `primary-500` a direita, separados por
  `neutral-900`.
- **R23. Engagement.** Tres modelos lado a lado, borda `line` que vira `ink` no hover.
  Selo "Exclusivo Aydara" em `accent2` (fundo `accent2-50`, borda `accent2-200`, texto
  `accent2-500`) no cartao de Extensao de time.
- **R24. TechnicalMethod.** Fundo `surface`. Grade de 3 colunas com divisores de 1px em
  `line`, 6 itens, numero mono `01` a `06` em `primary-500`.
- **R25. Faq.** Largura maxima de 840px, 6 perguntas, primeira aberta por padrao,
  comportamento da R17.
- **R26. FinalCta.** Bloco `ink` de raio 14px, CTA claro sobre escuro, contraste invertido
  do resto do site.

### Grupo E: paginas restantes

- **R27. `/solucoes`.** Cabecalho e indice das 4 frentes em lista editorial numerada, com
  a mesma seta de hover da Home.
- **R28. `/solucoes/[slug]`.** Detalhe com numero, titulo, paragrafo, e os blocos
  Aplicacoes (etiquetas), O que esta incluso (lista com check), O que nao entra (R-C7) e
  Sinais de que voce precisa disso, mais o bloco CTA escuro final.
- **R29. `/projetos`.** Cabecalho com "Projetos, 2024 a 2026" e grade de 8 cartoes,
  1 coluna no mobile, 2 a partir de 640px, 3 a partir de 1025px, divisores de 1px, hover
  para `surface`.
- **R30. `/projetos/[slug]`.** Detalhe com etiquetas de setor, tipo e ano, titulo, Desafio,
  Solucao, Entrega (lista com check) e Stack (etiquetas).
- **R31.** A trava de sigilo continua ativa e verificada: nenhum componente de projeto
  recebe `Project`, apenas `SafeProject` produzido por `resolveProjectDisclosure`.
  `clientName` e `clientLogo` seguem fora do tipo seguro, e vazamento continua sendo erro
  de compilacao.
- **R32. `/sobre`.** Titulo "Aydara" com descritor mono, 5 blocos editoriais com titulo
  mono em `primary-500` (O nome, O que fazemos, Por que existimos, Como trabalhamos, Onde
  estamos) e bloco CTA escuro. A historia do nome aparece **uma unica vez no site**, aqui.
- **R33. `/contato`.** Grade de 1,5fr por 1fr a partir de 999px. Formulario com os campos
  do prototipo, mais honeypot e marca temporal exigidos pelo schema. Coluna lateral com
  WhatsApp, e-mail, telefone e cidade. Estado de sucesso com as cores de
  `auxiliary.success`.
- **R34. `/legal/privacidade` e `/legal/termos`.** Cada uma com titulo, data de
  atualizacao em mono e os blocos do prototipo. A navegacao em pilula entre as duas vira
  link entre rotas reais (R-C6).
- **R35.** `not-found.tsx`, `error.tsx`, `sitemap.ts`, `robots.ts` e `opengraph-image.tsx`
  recriados nos mesmos caminhos, alinhados a nova paleta.

### Grupo F: arquitetura (UI separation)

- **R36.** UI em `src/components/**` contem JSX, classes, condicional visual e handler que
  so delega. `useState` local admitido apenas para estado puramente visual em `ui/` e
  `layout/`.
- **R37.** Estado, efeito e orquestracao vivem em `src/hooks/**`, no padrao de nome
  `use-*.hook.ts` ou `use*.hook.ts` conforme o vizinho ja estabelecido em
  `src/hooks/shared/`.
- **R38.** Tipo de dominio vive em `src/types/**`. Nenhum tipo de dominio definido apenas
  dentro de componente.
- **R39.** Copy e dado estatico vivem em `src/data/**`. Nenhum dado inline em componente.
- **R40.** Helper puro em `src/utils/**`, logica de dominio e infraestrutura em `src/lib/**`.
- **R41.** **Zero `any`.** Tipagem explicita em todo codigo novo.
- **R42.** Componentes de `src/components/ui/` copiados do DentalUNI sao reutilizados, nao
  reescritos. Extensao aditiva e permitida (R-C3).
- **R43.** Barrel unico por pasta de logica (`hooks`, `types`, `lib`, `utils`, `data`).
  Sem barrel em pasta de componente de UI ou de dominio.

### Grupo G: icones

- **R44.** Restaurar os 21 SVGs de `public/assets/icons/` de `HEAD`.
- **R45.** Corrigir o caminho de saida de `generateIcons.js` (R-C4) e **gerar**
  `src/scripts/IconsList.tsx` executando `node src/scripts/generateIcons.js`.
- **R46.** Proibido fabricar path de SVG em `IconsList.tsx`. Icone que falte vem por copia
  de `/home/fernando/devproj/Dashboard-DentalUNI/public/assets/icons/`, seguida de nova
  execucao do script.

### Grupo H: infraestrutura e seguranca

- **R47.** Restaurar de `HEAD`, sem alteracao de logica: `src/lib/csp.ts`,
  `src/lib/rate-limit.ts`, `src/lib/mailer.ts`, `src/lib/safe-url.ts`,
  `src/lib/project-disclosure.ts`, `src/lib/utils.ts`, `src/proxy.ts`,
  `src/schemas/contact.schema.ts`, `src/app/api/contato/route.ts` e os 5 arquivos de tipo
  de dominio.
- **R48.** `next.config.ts` permanece como esta. Os cabecalhos estaticos e o
  `poweredByHeader: false` ja atendem ao perfil.
- **R49.** Zod `.strict()` no corpo do endpoint de contato, rate limit por IP, honeypot e
  verificacao temporal preservados. Sem CAPTCHA de terceiro.
- **R50.** Nenhum segredo em codigo. `CONTACT_SMTP_URL` e `CONTACT_TO` continuam vindo de
  ambiente.

### Grupo I: conteudo

- **R51.** Toda a copy vem do prototipo, literal, com a unica excecao da pontuacao da
  R-C1.
- **R52.** `Feature-Documentation/CONTEUDO-SITE.md` recriado refletindo a copy do
  prototipo, nao o contrario.
- **R53.** Nenhum preco, faixa de valor ou ancora comercial. A rota `/precos` nao existe.
- **R54.** Nenhum depoimento. Nenhuma metrica sem fonte. Nenhum logotipo de cliente.
- **R55.** Nenhum placeholder e nenhum lorem ipsum.

---

## 5. FILES INVOLVED

Escopo fechado. Nenhuma tarefa toca arquivo fora desta lista.

### Editados (existem no disco)

```
tailwind.config.ts
src/components/ui/Button.tsx              (aditivo: variantes pill)
src/types/components/button.types.ts      (aditivo: uniao de variante)
src/scripts/generateIcons.js              (correcao de path de saida)
```

### Restaurados de `HEAD` sem alteracao de logica

```
src/lib/{csp,rate-limit,mailer,safe-url,project-disclosure,utils}.ts
src/proxy.ts
src/schemas/contact.schema.ts
src/app/api/contato/route.ts
src/types/{project,service,content,contact,component}.types.ts
src/types/index.ts
public/assets/icons/*.svg                 (21 arquivos)
public/assets/movie/movie-2.mp4
public/favicon.ico
```

### Recriados nos mesmos caminhos

```
src/app/{layout.tsx,globals.css,page.tsx,not-found.tsx,error.tsx,sitemap.ts,robots.ts,opengraph-image.tsx}
src/app/{icon.png,icon-dark.png}
src/app/solucoes/{page.tsx,[slug]/page.tsx}
src/app/projetos/{page.tsx,[slug]/page.tsx}
src/app/{sobre,contato}/page.tsx
src/app/legal/{privacidade,termos}/page.tsx
src/components/layout/{Header,Footer,MobileMenu,SkipLink,HighlightCursor}.tsx
src/components/PageHome/{Hero,Services,WhyAydara,Problem,Engagement,TechnicalMethod,Faq,FinalCta}.tsx
src/components/PageSolucoes/{SolutionIndex,SolutionDetail}.tsx
src/components/PageProjetos/{ProjectGrid,ProjectDetail}.tsx
src/components/PageSobre/AboutSections.tsx
src/components/PageContato/{ContactForm,ContactChannels}.tsx
src/components/PageLegal/LegalSection.tsx
src/components/shared/{SectionHeader,EditorialRow,CtaBlock,CheckList,TagList,Reveal}.tsx
src/hooks/shared/{useSectionReveal,useMagnetic,useHeaderScroll}.hook.ts
src/hooks/PageHome/useFaq.hook.ts
src/hooks/PageContato/useContactForm.hook.ts
src/hooks/index.ts
src/data/{site-config,nav-config,services,projects,faq,engagement-models,legal,seo,ui-strings}.ts
src/data/PageHome/{hero,why-aydara,technical-method,problem}.ts
src/data/PageSobre/about.ts
src/data/PageContato/contact-form.ts
src/data/index.ts
src/utils/index.ts
src/lib/index.ts
src/scripts/IconsList.tsx                 (GERADO pelo script, nunca escrito a mao)
public/assets/img/aydara-{logo,favicon}-{black,white}.png
Feature-Documentation/CONTEUDO-SITE.md
```

### Fora de escopo, nao tocados

```
next.config.ts  tsconfig.json  biome.json  postcss.config.js  package.json
.devin/**  .claude/**  AGENTS.md  README.md
src/components/ui/{Badge,Container,Dropdown,DropInput,FaqItem,FloatingLabelInput,
  LoadingState,MarkdownContent,RadioButton,Tab,Tooltip}.tsx
src/hooks/shared/{useBreakpoint,useButton,useDropdownMenu,useDropInput,
  useFloatingLabelInput,useHasMounted,useKeyboardAccessibility}.hook.ts
src/utils/{input-mask,react-hook-form-error-message}.helpers.ts
claude-design-nova-ui-aydara/**  (fonte de verdade, somente leitura)
```

---

## 6. CRITERIOS DE ACEITE

| ID | Criterio | Como verificar |
|---|---|---|
| A1 | `tsc --noEmit` sem erro | `bun run typecheck` |
| A2 | Biome sem erro | `bun run lint` |
| A3 | Zero `style={{` novo em `src/` | `grep -rn 'style={{' src/` |
| A4 | Zero `any` em codigo novo | `grep -rnE ':\s*any\b|as any' src/` |
| A5 | Zero travessao em copy de produto | `grep -rn '—' src/ Feature-Documentation/CONTEUDO-SITE.md` |
| A6 | Nenhum token Tailwind orfao | varredura de classes contra o config |
| A7 | `IconsList.tsx` gerado, nao fabricado | saida literal do script com a contagem de icones |
| A8 | Trava de sigilo intacta | `SafeProject` e o unico tipo aceito pelos componentes de projeto |
| A9 | Nenhum preco em nenhuma pagina | `grep -rniE 'R\$|preco|a partir de' src/` |
| A10 | Copy identica ao prototipo, salvo pontuacao da R-C1 | conferencia bloco a bloco |
| A11 | 4 frentes e 3 modelos preservados | `src/data/services.ts` e `engagement-models.ts` |
| A12 | Validacao visual e de runtime | **exclusiva do Fernando no browser** |

`typecheck` verde prova que compila. **Nao** prova que o produto funciona
(`.devin/memory/lesson-typecheck-nao-e-portao-de-produto.md`). A1 e A2 fecham a garantia
de tipo e de lint. A garantia de produto e A12, e e humana.

---

## 7. PORTAO DE RESULTADO (faixa PROFUNDA)

`nemesis-outcome-gate.md` exige medida observada do efeito pretendido, nao apenas
compilacao. O que **e** mensuravel pelo agente nesta sessao, e entra no relatorio com
saida literal:

- contagem de `style={{` em `src/`, antes e depois
- contagem de travessoes em copy de produto, antes e depois
- contagem de classes Tailwind orfas em `src/components/ui/`, antes e depois
- contagem de ocorrencias de `any`
- contagem de icones processados pelo script
- placar de `typecheck` e de `lint`

O que **nao** e mensuravel pelo agente, e fica declarado como lacuna, nao omitido:
Lighthouse, LCP em 4G, peso de JavaScript da home, contraste renderizado e navegacao por
teclado. Todos exigem execucao no browser, e `bun run dev` e `bun run build` sao proibidos
ao agente (invariante 3 do `AGENTS.md`). Essas medidas ficam para o Fernando.

---

## 8. FORA DE ESCOPO

Nada aqui e executado nesta SPEC.

- Blog, CMS, area autenticada, idioma ingles, pagina de precos (fase 2 ou inexistentes)
- Alteracao de `next.config.ts`, `biome.json`, `tsconfig.json` ou de dependencia
- Reescrita de qualquer componente copiado do DentalUNI
- Qualquer comando git de escrita
- `bun run dev` e `bun run build`

---

## 9. ANEXO: as 15 substituicoes de pontuacao da R-C1

A palavra nao muda. Somente o sinal. Sao 14 travessoes (em dash) mais 1 meia-risca
(en dash), porque a regra 1 da `nemesis-documentation-style.md` proibe os dois e manda usar
"1 a 3" em intervalo numerico.

| # | Arquivo do prototipo | Trecho, com o travessao marcado | Sinal que entra |
|---|---|---|---|
| 1 | `Home:163` | "incluso em toda entrega **—** sem isso" | virgula |
| 2 | `Home:301` | "sustenta o processo **—** com acesso por perfil" | virgula |
| 3 | `Home:302` | "modernizar por etapas **—** sem parar a operacao" | virgula |
| 4 | `Home:303` | "onde regra nao resolve **—** sempre sobre os seus dados" | virgula |
| 5 | `Home:323` | "sobre os entregaveis **—** o codigo e seu" | dois-pontos |
| 6 | `Home:349` | "Sim **—** comecamos por um diagnostico tecnico" | virgula |
| 7 | `Solucoes:22` | "trava hoje **—** cada frente detalha" | virgula |
| 8 | `Projetos:23` | "anonimizada por padrao **—** sigilo e rotina" | dois-pontos |
| 9 | `Projetos:118` (a) | "ponta a ponta **—** autenticacao" | virgula |
| 10 | `Projetos:118` (b) | "de audio **—** para provar capacidade" | virgula |
| 11 | `Projetos:123` | "prospeccao qualificada **—** dado externo sujo" | dois-pontos |
| 12 | `Contato:48` | "para um colega **—** nao precisa de termo tecnico" | virgula |
| 13 | `Sobre:32` | "na mesma entrega **—** separar as duas coisas" | dois-pontos |
| 14 | `Sobre:41` | "com a documentacao junto **—** continuar conosco" | dois-pontos |
| 15 | `Projetos:21` | "Projetos · 2024**–**2026" (meia-risca) | "2024 **a** 2026" |

---

## 10. RASTREABILIDADE

| Item | Fonte |
|---|---|
| Faixa PROFUNDA | `.devin/rules/nemesis-request-triage.md` |
| Postura por comando | `.devin/rules/nemesis-fable-method.md` F1 |
| Escopo integral preservado | `.devin/rules/scope-integrity.md` |
| Proibicao de travessao | `AGENTS.md` invariante 10, `nemesis-documentation-style.md` R1 |
| Proibicao de preco e depoimento | `AGENTS.md` invariantes 7 e 8 |
| Trava de sigilo | `AGENTS.md` invariante 12 |
| Nao reescrever componente copiado | `AGENTS.md` secao 10 |
| Git exclusivo do humano | `AGENTS.md` invariante 2, perfil regra 5 |
| Portao de resultado | `.devin/rules/nemesis-outcome-gate.md` |
| Licao do typecheck | `.devin/memory/lesson-typecheck-nao-e-portao-de-produto.md` |
| UI separation | `.devin/rules/ui-separation-convention.md` |
| Arquitetura de pastas | `.devin/rules/Arquitetura-pastas-arquivos.md` |
