# PLAN_003: Sistema de containers

> Spec: `Feature-Documentation/SPECS/SPEC_003_sistema-de-containers.md`
> Verificacao de cada tarefa: `bun run typecheck`. Ao fim: `bun run lint` + os 3 greps de R7.

## Ordem de execucao

As tarefas 1 a 3 constroem a fundacao. Da 4 em diante e propagacao, e cada uma so depende
da 3.

---

## T1: breakpoint `@wide` e remocao da duplicidade no Tailwind

**Arquivo:** `tailwind.config.ts`

1. Em `theme.screens`, acrescentar `"@wide": { min: "1441px" }` antes de `"@UltraWide"`.
2. Remover o bloco `theme.container` inteiro (linhas 239 a 247): ele so alimentava a classe
   `container`, usada em um unico lugar que a T2 reescreve.
3. Manter `theme.extend.maxWidth.containerLarge` e `containerXLarge` intactos.

**Verificacao:** `bun run typecheck`

---

## T2: contrato de variantes do Container

**Arquivo:** `src/types/components/container.types.ts`

`variant` passa de `"reset-0"` para `"reset-0" | "prose"`, documentado.

**Verificacao:** `bun run typecheck`

---

## T3: reescrita do Container

**Arquivo:** `src/components/ui/Container.tsx`

Regras:
- largura padrao: `w-full max-w-containerLarge @wide:max-w-none`
- gutter padrao: `px-[5%]`
- `variant="reset-0"`: sem gutter, sem `max-w`, `w-full`
- `variant="prose"`: `max-w-[1000px]` em qualquer largura, gutter padrao
- sempre `mx-auto`
- a classe `container` do Tailwind sai

**Verificacao:** `bun run typecheck`

---

## T4: Hero mobile-first

**Arquivo:** `src/components/PageHome/Hero.tsx`

- `<section>`: `p-2 pb-0` vira `p-0 @tablet:p-2 @tablet:pb-0`
- bloco interno: `rounded-none @tablet:rounded-card`, remover `max-w-*`, `mx-auto` e `px-[5%]`
- o conteudo (o `RevealGroup` que hoje tem `relative`) passa a ser envolvido por
  `<Container>`, que devolve o respiro horizontal

**Verificacao:** `bun run typecheck`

---

## T5 a T9: secoes da Home

| Tarefa | Arquivo | Mudanca |
|---|---|---|
| T5 | `PageHome/Services.tsx` | secao mantem `py-*`, conteudo em `<Container>` |
| T6 | `PageHome/WhyAydara.tsx` | secao mantem `bg-surface py-*`, div interna vira `<Container>` |
| T7 | `PageHome/Problem.tsx` | secao mantem `bg-black py-*`, `RevealGroup` recebe as classes de grid dentro de `<Container>` |
| T8 | `PageHome/Engagement.tsx` | conteudo em `<Container>` |
| T9 | `PageHome/Faq.tsx` + `PageHome/FinalCta.tsx` | conteudo em `<Container>` |

Em todos: remover `mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%]`.

**Verificacao de cada uma:** `bun run typecheck`

---

## T10: layout (Header e Footer)

- `Header.tsx:65`: a div de medidas vira `<Container className="flex items-center ...">`
- `Footer.tsx:52` e `:156`: idem

**Verificacao:** `bun run typecheck`

---

## T11: PageProjetos e PageSobre

- `ProcessRoadmap.tsx`, `Deliverables.tsx`, `AboutPrinciples.tsx`: div interna vira `<Container>`
- `AboutSections.tsx`: vira `<Container variant="prose">`

**Verificacao:** `bun run typecheck`

---

## T12: PageLegal e shared

- `LegalSection.tsx`: `<Container variant="prose">`
- `CtaBlock.tsx`: o cartao escuro mantem `rounded-card bg-ink` e vira `<Container>`

**Verificacao:** `bun run typecheck`

---

## T13: rotas

- `app/projetos/page.tsx` (4 secoes)
- `app/sobre/page.tsx` (2 secoes, a primeira em `variant="prose"`)
- `app/contato/page.tsx` (2 secoes)
- `app/not-found.tsx`, `app/error.tsx`

**Verificacao:** `bun run typecheck`

---

## T14: portao de resultado

Rodar os tres greps de R7 e `bun run lint`. Registrar a saida literal.
