# PLAN_002: Refatoracao de UI para a nova direcao do Claude Design

> Plano de implementacao de `SPEC_002_refatoracao-ui-nova-direcao.md`.
> Cobre **100% dos requisitos R1 a R55**. Faixa PROFUNDA.
> `sensitive_surface: true` (toca `src/app/api/contato/**`, `src/proxy.ts`, trava de sigilo).

## Gates registrados antes da execucao

### Skill 0, Ponto 1 (pre-spec): PROSSEGUIR

Hipoteses rivais testadas por comando, nao por suposicao:

| Hipotese | Observacao que a decidiu | Desfecho |
|---|---|---|
| "o repositorio esta intacto, e so editar" | `git status --short \| wc -l` retornou 164, todas deletions | **falsificada**, a SPEC absorveu a correcao na secao 1 |
| "framer-motion e dependencia disponivel" | ausente em `node_modules`, presente em `package.json`; `bun install --frozen-lockfile` instalou `framer-motion@12.43.0` | confirmada apos instalar |
| "os componentes de `ui/` funcionam na paleta Aydara" | 58 ocorrencias de token inexistente, 25 distintas | **falsificada**, gerou R-C2 e R6 |
| "o prototipo respeita a invariante 10" | 14 travessoes contados por `grep -o '—' \| wc -l` | **falsificada**, gerou R-C1 e o anexo da secao 9 |
| "`generateIcons.js` grava onde `Icon.tsx` le" | linha 6 grava em `src/script/`, linha 3 de `Icon.tsx` le `src/scripts/` | **falsificada**, gerou R-C4 |

Base do veredito: a SPEC nao reduz escopo, mantem as 4 frentes e os 3 modelos, preserva as
invariantes 7, 8, 10 e 12 do `AGENTS.md`, e declara as lacunas de medicao em vez de
esconde-las. Nenhum caminho inventado: todo path citado foi confirmado no disco ou em `HEAD`.

### Skill 2, rule control (6 regras do perfil): PASS

| Regra do perfil | Veredito | Base |
|---|---|---|
| 1. TS/TSX em `src/**`, sem UI kit pesado | PASS | nenhuma dependencia nova, nenhuma pasta na raiz |
| 2. Toolchain Bun + Next + Biome, typecheck apos alteracao | PASS | `bun install --frozen-lockfile` preserva `bun.lock`; sem npm, yarn ou ESLint |
| 3. Areas sensiveis declaradas | PASS | `sensitive_surface: true` acima |
| 4. Nenhuma tarefa fora de FILES INVOLVED | PASS | secao 5 da SPEC fecha a lista |
| 5. Git de escrita e do humano | PASS | so `git show` e `git status`, ambos leitura |
| 6. Sem segredo, sem rota inventada | PASS | rotas identicas as de `HEAD`; env preservado |

---

## Fase 1: fundacao (tokens, marca, icones, infraestrutura)

### T1. Camada de tokens no `tailwind.config.ts`
- **Arquivo:** `tailwind.config.ts`
- **Faz:** substitui o scale `primary` pelo azul-cobalto (R1); `accent` vira objeto com
  `DEFAULT`, `default` e `light` apontando para `#2547E0` (R2, e resolve
  `text-accent-default` e `bg-accent-light` usados pelos componentes copiados); adiciona
  `black: "#121110"` (R3); `boxShadow.focus` para `rgba(37,71,224,0.35)` (R4); adiciona
  `secondary`, `stroke`, `redSTD`, `danger` mapeados sobre a paleta Aydara (R6). Preserva
  `neutral`, `accent2`, `base`, `surface`, `line`, `ink`, `ink2`, `auxiliary` (R5).
  Adiciona `content` para `src/hooks` e `src/types` e `minHeight.hero`.
- **Verifica:** `bun run typecheck`

### T2. Restaurar binarios e infraestrutura de `HEAD`
- **Faz:** `git show HEAD:<path> > <path>` para os 21 SVGs, `movie-2.mp4`, `favicon.ico`,
  `src/lib/*` (6), `src/proxy.ts`, `src/schemas/contact.schema.ts`,
  `src/app/api/contato/route.ts`, os 5 tipos de dominio e `src/types/index.ts`
  (R44, R47, R49, R50).
- **Verifica:** `ls` das contagens, `git status --short` mostra os paths deixando de ser ` D `

### T3. Marca nova
- **Faz:** copia os 4 PNGs do prototipo para `public/assets/img/`; gera
  `src/app/icon.png` e `src/app/icon-dark.png` (R9, R12).
- **Verifica:** `ls -la public/assets/img src/app/*.png`

### T4. Corrigir e executar `generateIcons.js`
- **Arquivo:** `src/scripts/generateIcons.js`
- **Faz:** `outputFile` passa a `src/scripts/IconsList.tsx` (R-C4, R45).
- **Executa:** `node src/scripts/generateIcons.js`
- **Verifica:** saida literal com a contagem de icones processados; `IconsList.tsx` existe
  e nao foi escrito a mao (R46)

### T5. Variantes pilula em `Button.tsx`
- **Arquivos:** `src/types/components/button.types.ts`, `src/components/ui/Button.tsx`
- **Faz:** adiciona `"pill"` e `"pill-invert"` a uniao de `variant`; adiciona os dois ramos
  correspondentes no `clsx`, sem tocar em nenhum ramo existente (R-C3, R42).
- **Verifica:** `bun run typecheck`

---

## Fase 2: dados e tipos (a copy do prototipo vira dado tipado)

### T6. `src/types/**`
- **Faz:** confirma que os tipos restaurados cobrem a copy do prototipo; adiciona
  `HomeProblemContent`, `AboutSection` e `SolutionSignal` se faltarem. Sem `any` (R38, R41).

### T7. `src/data/site-config.ts`, `nav-config.ts`, `ui-strings.ts`, `seo.ts`
- **Faz:** restaura de `HEAD` e ajusta ao prototipo: `mainNav` de 5 itens,
  `headerCta` "Diagnosticar meu projeto", `footerSolutions` com os rotulos curtos do
  rodape do prototipo, `legalNav` de 2 itens (R39, R51).

### T8. `src/data/services.ts`
- **Faz:** as 4 frentes com numero `(001)` a `(004)`, titulo, `intro`, `applications`,
  `included`, `notIncluded`, `signals`, tudo com a copy do prototipo
  (`Solucoes.dc.html:107-136` para o detalhe, `Home.dc.html:300-303` para a linha da Home).
  Travessoes das linhas 301, 302 e 303 substituidos por virgula (R-C1 itens 2, 3 e 4).

### T9. `src/data/projects.ts`
- **Faz:** os 8 projetos com os slugs, `disclosure`, `authorizationOnFile` e `front` de
  `HEAD`, e `sector`, `year`, `deliveryType`, `title`, `challenge`, `solution`, `delivery`,
  `stack` do prototipo (`Projetos.dc.html:91-132`). Travessoes das linhas 118 e 123
  substituidos (R-C1 itens 9, 10 e 11).

### T10. `src/data/faq.ts`, `engagement-models.ts`, `legal.ts`
- **Faz:** 6 perguntas do prototipo, 3 modelos com `exclusive` no terceiro e o rotulo
  "Exclusivo Aydara", 8 blocos de privacidade e 5 de termos. Travessao da linha 349 do
  `Home` substituido (R-C1 item 6).

### T11. `src/data/PageHome/*`, `PageSobre/about.ts`, `PageContato/contact-form.ts`
- **Faz:** `hero.ts`, `why-aydara.ts`, `problem.ts`, `technical-method.ts` com a copy do
  prototipo. `about.ts` com os 5 blocos do `Sobre.dc.html`. `contact-form.ts` com rotulos,
  opcoes dos 3 selects, texto do checkbox, mensagens de sucesso e de erro. Travessoes das
  linhas 163 e 323 do `Home`, 32 e 41 do `Sobre` e 48 do `Contato` substituidos
  (R-C1 itens 1, 5, 12, 13 e 14).

### T12. Barrels de logica
- **Faz:** `src/data/index.ts`, `src/hooks/index.ts`, `src/lib/index.ts`,
  `src/utils/index.ts`, um por pasta de logica, nenhum em pasta de componente (R43).

---

## Fase 3: hooks de motion e de estado

### T13. `useSectionReveal.hook.ts`
- **Faz:** `variants` de container e de item, `staggerChildren` de 0,09s, deslocamento de
  22px, duracao de 0,7s, curva `[0.16, 1, 0.3, 1]`, `viewport` com `once: true` e
  `amount: 0.15`. Retorna objeto neutro quando `useReducedMotion()` e verdadeiro
  (R13, R18).

### T14. `useMagnetic.hook.ts`
- **Faz:** `onMouseMove` com fator 0,25 em X e 0,35 em Y a partir do centro,
  `onMouseLeave` que zera. Desligado sob `prefers-reduced-motion` (R15, R18).

### T15. `useHeaderScroll.hook.ts`
- **Faz:** listener passivo de scroll, limiar de 24px, retorna `scrolled` (R16).

### T16. `useFaq.hook.ts` e `useContactForm.hook.ts`
- **Faz:** FAQ com `openIndex` iniciando em 0 e alternancia para `-1` (R17).
  Formulario com `react-hook-form` mais `zodResolver` sobre `longFormSchema`, injecao de
  honeypot e `startedAt` no submit, `POST` para `/api/contato`, estados de envio
  (R33, R49).

---

## Fase 4: layout e componentes compartilhados

### T17. `HighlightCursor.tsx`
- **Faz:** componente client-only, ponto de 10px em `primary-500`, cresce para 34px com
  `primary-500/20` sobre `a` e `button`, `pointer-events-none`, oculto sob
  `prefers-reduced-motion` e em ponteiro grosso (R14).

### T18. `Header.tsx` e `MobileMenu.tsx`
- **Faz:** sticky, altura de 84px para 64px por `useHeaderScroll`, fundo
  `base/85` para `base/92` com `backdrop-blur`, borda `line`, logo nova de 30px sem texto
  ao lado, nav de 5 itens com item ativo em `ink`, CTA pilula, botao de menu a partir de
  abaixo de 999px, overlay de menu em tela cheia (R10, R16).

### T19. `Footer.tsx`
- **Faz:** fundo `black`, logo branca de 34px, frase de posicionamento em `neutral-400`,
  3 colunas (Navegacao, Solucoes, Contato), circulos de LinkedIn e GitHub com borda
  `neutral-800` que vira `primary-500` no hover, barra inferior com os 2 links legais e o
  copyright em mono (R11).

### T20. `src/components/shared/*`
- **Faz:** `SectionHeader` (etiqueta mono, titulo, subtitulo), `EditorialRow` (linha
  numerada com seta de hover, usada por Home e por `/solucoes`), `CtaBlock` (bloco escuro
  com titulo e CTA), `CheckList` (lista com `iconCheck`), `TagList` (etiquetas),
  `Reveal` (envelope de `useSectionReveal`). Props tipadas, sem dado inline (R36, R39).

### T21. `layout.tsx`, `globals.css`, `SkipLink.tsx`
- **Faz:** `layout.tsx` com Inter e Fragment_Mono por `next/font/google`, `metadata` com
  `icons` por esquema de cor, JSON-LD de organizacao, `HighlightCursor`, `Header`, `main`,
  `Footer`. `globals.css` restaurado e reduzido a resets, seletores de base, `::selection`
  e a regra de `prefers-reduced-motion`; as classes `.reveal`, `.hero-*` e `.preloader`
  saem porque o motion passa a ser Framer Motion (R7, R12, R21).

---

## Fase 5: Home

### T22. `Hero.tsx` (R19)
### T23. `Services.tsx` (R20, consome `EditorialRow`)
### T24. `WhyAydara.tsx` (R21)
### T25. `Problem.tsx` (R22)
### T26. `Engagement.tsx` (R23)
### T27. `TechnicalMethod.tsx` (R24)
### T28. `Faq.tsx` (R25, consome `useFaq`)
### T29. `FinalCta.tsx` (R26, consome `CtaBlock`)
### T30. `src/app/page.tsx`
- **Faz:** rota fina que monta as 8 secoes na ordem do prototipo. Alternancia de fundo
  respeitando R8: `base` no Hero e Services, `surface` no WhyAydara, `black` no Problem,
  `base` no Engagement, `surface` no TechnicalMethod, `base` no Faq, `ink` no FinalCta.

---

## Fase 6: rotas restantes

### T31. `/solucoes` e `/solucoes/[slug]` (R27, R28, R-C7)
### T32. `/projetos` e `/projetos/[slug]` (R29, R30, R31)
- **Faz:** os componentes recebem `SafeProject`, produzido por `resolveProjectDisclosure`.
  Nenhum componente ve `Project`.
### T33. `/sobre` (R32)
### T34. `/contato` (R33)
### T35. `/legal/privacidade` e `/legal/termos` (R34)
### T36. `not-found.tsx`, `error.tsx`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx` (R35)

---

## Fase 7: documentacao e validacao

### T37. `Feature-Documentation/CONTEUDO-SITE.md`
- **Faz:** recria refletindo a copy do prototipo, que passa a ser a fonte (R52).

### T38. Validacao e portao de resultado
- **Executa:** `bun run typecheck`, `bun run lint`, e as contagens do portao (secao 7 da
  SPEC), com saida literal antes e depois.
- **Declara:** as lacunas nao mensuraveis pelo agente (Lighthouse, LCP, peso de JS,
  contraste renderizado, navegacao por teclado).
- **Para:** PARADA UNICA. Validacao visual e de runtime e exclusiva do Fernando.

---

## Ordem de execucao e dependencias

```
T1 ─┬─ T5 ─────────────────────────┐
    └─ T2 ─ T4 ─ T6 ─ T7..T12 ─ T13..T16 ─ T17..T21 ─ T22..T30 ─ T31..T36 ─ T37 ─ T38
T3 ─────────────────────────────────┘
```

`bun run typecheck` roda ao fim de cada fase, nao apenas no final.
