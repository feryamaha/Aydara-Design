# SPEC_003: Sistema de containers, fonte unica de largura e gutter

> Ciclo: auditoria e refatoracao do sistema de containers.
> Faixa: PROFUNDA. Pipeline: `nemesis-sdd-pipeline-auto.md`.
> Data: 05/08/2026. Origem: ordem literal do Fernando.

## Intencao declarada pelo Fernando

> "A MINHA IDEIA COM ESSA TAREFA E QUE A PARTIR DE 1441px todas as paginas do projeto
> assuma 100% do width de qualquer tela."

Essa frase governa a spec inteira. Onde houver duvida de interpretacao, ela decide.

## Sintomas observaveis (levantados por comando em 05/08/2026)

| Sintoma | Evidencia |
|---|---|
| `Container.tsx` existe e **nao e importado por nenhum arquivo** | `grep -rln "ui/Container" src/` retorna vazio |
| Largura declarada a mao em 22 lugares | `grep -rn "max-w-container" src/ \| wc -l` = 22 |
| Gutter declarado a mao em 27 lugares | `grep -rn 'px-\[5%\]' src/ \| wc -l` = 27 |
| `@UltraWide` usado como largura de container em 24 lugares | `grep -rn "@UltraWide" src/ \| wc -l` = 24 |
| Gutter concorrente dentro do proprio Container | `Container.tsx:5` usa `px-[16px] @tablet:px-[80px]`, e o resto do site usa `px-[5%]` |
| Duas fontes de verdade no Tailwind | `theme.extend.maxWidth` (linhas 163 a 168) e `theme.container.screens` (linhas 239 a 247) declaram os mesmos tokens |
| Acima de 1440px a pagina para de crescer ate 1929px | `@UltraWide` e `min: 1929px`, entao entre 1441 e 1928 o conteudo fica travado em 1440px com faixas vazias nas laterais |

O ultimo item e o defeito que o Fernando enxergou. `@UltraWide` comeca em 1929px, entao existe
uma faixa de quase 500px de largura onde a pagina simplesmente nao acompanha a tela.

## REQUIREMENTS

### R1: Container e a fonte unica de limitacao de largura

- `Container.tsx` e o unico lugar do projeto que declara largura maxima de layout.
- Todo componente de `src/app/**` e `src/components/**` que hoje declara
  `mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge` passa a usar `<Container>`.
- Nenhuma ocorrencia de `max-w-containerLarge` ou `max-w-containerXLarge` sobra fora de
  `Container.tsx`.

### R2: `tailwind.config.ts` com fonte unica de verdade

- A duplicidade entre `theme.extend.maxWidth` e o bloco `theme.container` e eliminada.
- **Sobrevive `theme.extend.maxWidth`**, que e o que `Container.tsx` consome via
  `max-w-containerLarge`. O bloco `theme.container` e removido: ele so alimentava a classe
  `container` do Tailwind, aplicada em um unico lugar (`Container.tsx:9`) e redundante com
  o `max-w-*` que esta na mesma linha.
- Entra o breakpoint `@wide: { min: "1441px" }`, que e o limiar declarado pelo Fernando.
  `@UltraWide` (1929px) permanece no config para outros usos, mas **fica proibido para
  largura de container**.

### R3: Sem gutters concorrentes

- `Container.tsx` define o respiro padrao `px-[5%]`, que e o que o site inteiro ja praticava.
- `variant="reset-0"` zera o padding, para conteudo full-bleed.
- Todas as ocorrencias manuais de `px-[5%]`, `px-[16px]` e `px-[80px]` sao removidas dos
  componentes e passam a vir do Container.
- Excecao declarada: `MobileMenu.tsx` e um painel `fixed inset-0`, nao um container de
  pagina. O padding dele permanece local.

### R4: Acima de 1441px, todas as paginas em 100% da largura

- `Container.tsx` aplica `max-w-containerLarge` (1440px) ate 1440px e libera para
  `w-full` a partir de 1441px, via `@wide:max-w-none`.
- Nenhum container usa `@UltraWide` para largura.
- Vale para todas as rotas: `/`, `/projetos`, `/sobre`, `/contato`, `/legal/*`,
  `not-found` e `error`.

### R5: Hero mobile-first

- No mobile o bloco do hero e full-bleed: `rounded-none`, sem padding horizontal proprio,
  e sem a moldura `p-2` da secao.
- A borda arredondada (`rounded-card`) e a moldura voltam a partir de `@tablet` (999px).
- O conteudo interno do hero respeita o `Container`, e nao um `px-[5%]` proprio.

### R6: Variante de medida de leitura

Tres superficies hoje limitam a largura por legibilidade, e nao por layout de pagina:

| Arquivo | Largura atual |
|---|---|
| `PageSobre/AboutSections.tsx:12` | `max-w-[900px] @UltraWide:max-w-[1100px]` |
| `PageLegal/LegalSection.tsx:21` | `max-w-[900px] @UltraWide:max-w-[1100px]` |
| `app/sobre/page.tsx:36` | `max-w-[1000px] @UltraWide:max-w-[1200px]` |

Elas recebem `variant="prose"` no `Container`, que aplica `max-w-[1000px]` em qualquer
largura de tela. Motivo: R4 fala de **pagina**, e linha de texto corrido acima de 1000px
quebra a legibilidade. A medida de leitura continua vindo do `Container`, entao R1 e
respeitada: nao ha largura maxima declarada fora dele.

`[DECISAO TECNICA DECLARADA]` Esta e a unica interpretacao da spec que nao e literal na
frase do Fernando. Se ele quiser texto corrido tambem em 100% acima de 1441px, e trocar
uma linha em `Container.tsx`.

### R7: Reauditoria completa

- Varredura de `src/app/**` e `src/components/**`.
- Criterio de aceite verificavel:
  - `grep -rn "max-w-container" src/ | grep -v "ui/Container.tsx"` retorna vazio
  - `grep -rn "@UltraWide:max-w" src/` retorna vazio
  - `grep -rn 'px-\[5%\]' src/ | grep -v "ui/Container.tsx"` retorna apenas a excecao de R3

## FILES INVOLVED

```text
src/components/ui/Container.tsx              (reescrito)
src/types/components/container.types.ts      (variantes)
tailwind.config.ts                           (breakpoint @wide, remocao do bloco container)

src/app/projetos/page.tsx
src/app/sobre/page.tsx
src/app/contato/page.tsx
src/app/not-found.tsx
src/app/error.tsx

src/components/layout/Header.tsx
src/components/layout/Footer.tsx
src/components/PageHome/Hero.tsx
src/components/PageHome/Services.tsx
src/components/PageHome/WhyAydara.tsx
src/components/PageHome/Problem.tsx
src/components/PageHome/Engagement.tsx
src/components/PageHome/Faq.tsx
src/components/PageHome/FinalCta.tsx
src/components/PageProjetos/ProcessRoadmap.tsx
src/components/PageProjetos/Deliverables.tsx
src/components/PageSobre/AboutSections.tsx
src/components/PageSobre/AboutPrinciples.tsx
src/components/PageLegal/LegalSection.tsx
src/components/shared/CtaBlock.tsx
```

`MobileMenu.tsx` aparece na varredura mas **nao entra**: painel fixo, nao container.

## Fora de escopo

- Alterar espacamento vertical (`py-*`) de qualquer secao.
- Alterar cor, tipografia ou conteudo.
- Tocar em `src/components/ui/*` alem do `Container`.

## Superficie sensivel

`sensitive_surface: false`. Nenhum arquivo de `src/app/api/**`, cookie, secret ou header.

## Validacao

```bash
bun run typecheck
bun run lint
```

Mais os tres greps de criterio de aceite de R7. Validacao visual e do Fernando.
