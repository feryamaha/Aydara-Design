# Site institucional Aydara, fase 1 — Plano de Implementacao (v3)

> **Para agentes**: executar com `nemesis-subagent-driven-development`.
> **Antes de qualquer TASK de copia, reler R3 da SPEC.** O verbo e `cp`. Nao e "portar",
> nao e "adaptar", nao e "reescrever". A ISSUE_001 nasceu exatamente dessa confusao.

**Objetivo**: site institucional da Aydara publicavel em localhost, com componentes copiados
dos projetos Dental UNI e Odontolife, scaffold identico ao deles, estilo visual medido da
Insany e paleta da Aydara.

**Spec**: `Feature-Documentation/SPECS/SPEC_001_site-institucional-aydara-fase-1.md` (v3)

**Issue de origem**: `Feature-Documentation/ISSUE/ISSUE_001_violacao-copia-componentes-task-23.md`

**Modulos Afetados**: raiz, `src/app/`, `src/components/`, `src/data/`, `src/hooks/`,
`src/lib/`, `src/schemas/`, `src/scripts/`, `src/types/`, `src/utils/`, `public/assets/icons/`,
`scripts/`.

**Arquitetura**: App Router monolingue PT-BR. Estilo inteiro em `tailwind.config.ts`
(Tailwind 3.4.19), `globals.css` so resets. Componentes copiados por `cp`. Estado em
`src/hooks/`, contratos em `src/types/`, copy em `src/data/`, Zod em `src/schemas/`,
dominio e infra em `src/lib/`. Boundary do Next 16 em `src/proxy.ts` para CSP com nonce.

**Tech Stack**: bun 1.3.13, next 16.2.9, react 19.2.3, typescript 5.9.3, tailwindcss 3.4.19,
@biomejs/biome 2.5.6, zod 3.25.76, react-hook-form 7.83.0, @hookform/resolvers 5.5.7,
clsx 2.1.1, tailwind-merge 3.6.0, nodemailer 7.0.9.

**Origens confirmadas em disco** (27 arquivos, verificados por `ls` com contagem de linhas
em 28/07/2026, antes da escrita deste plano).

---

## Fase 0, protocolo de copia

## TASK 0: Protocolo obrigatorio antes das TASKS de copia

**Verificacao**: n/a, e regra de execucao

**Procedimento por arquivo do manifesto**:

```bash
cp "<ORIGEM_ABSOLUTA>" "<DESTINO>"      # 1. copia literal, registrada no relatorio
diff "<ORIGEM_ABSOLUTA>" "<DESTINO>"    # 2. precisa sair vazio neste ponto
# 3. so entao aplicar o diff autorizado da TASK, categorias (a) a (d) de SPEC R3.9
```

Proibido abrir o editor antes do `cp`. Proibido escrever o arquivo de destino com `Write`.

---

## Fase 1, bootstrap

## TASK 1: Manifesto

**Arquivos**: CREATE `package.json`
**Verificacao**: `bun install && ls node_modules/next/package.json`
**Descricao**: versoes de SPEC C6.4. Scripts `dev`, `build`, `start`, `typecheck`, `lint`,
`format`, `generate:icons`, `outcome-gate`. `dev` e `build` nunca executados pelo agente.

## TASK 2: TypeScript

**Arquivos**: COPY `Portal-Odontolife_Auclan-Design/tsconfig.json` para `tsconfig.json`
**Verificacao**: `bun run typecheck`
**Diff autorizado**: remover `include` de scripts do dominio Dental
(`scripts/generateIcons.js`, `next.config.js`, entradas `.next\\dev`) e o `exclude` de
`node_modules/html2canvas`, que nao existem aqui. Categoria (d).

## TASK 3: PostCSS e Biome

**Arquivos**: COPY `Hotsite_DentalUNI_v0/postcss.config.js` para `postcss.config.js`;
CREATE `biome.json`
**Verificacao**: `bun run lint`
**Descricao**: `biome.json` e autoral porque a origem usa ESLint. Regras recomendadas,
2 espacos, aspas duplas, ignorando `.next`, `node_modules`, `next-env.d.ts` e `bun.lock`.

## TASK 4: Next config

**Arquivos**: CREATE `next.config.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: forma do `Portal-Odontolife_Auclan-Design/next.config.js`, em TS:
`reactStrictMode`, `poweredByHeader: false`, `turbopack.resolveAlias` para `@`,
`securityHeaders` com HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`,
`Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`.

## TASK 5: Tailwind config, sistema visual Insany com paleta Aydara

**Arquivos**: CREATE `tailwind.config.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: estrutura do `Hotsite_DentalUNI_v0/tailwind.config.ts`, valores da tabela C2
da SPEC. Escalas `primary` (de `#C25A2C`), `neutral` (de `#FAF8F5` a `#1A1815`),
`accent2` (de `#1F5F5B`), aliases `base`, `surface`, `line`, `ink`, `auxiliary`.
`fontSize` com `display` 9rem/0.92/-0.06em, `h1` 3.75rem/1.1/-0.06em, `h2` 5.375rem/1.0,
`h3` 2.5rem/1.1/-0.06em, `lead` 1.5rem/-0.04em, `md` 1.0625rem/1.55, `base` 1rem/1.55,
`sm` 0.875rem/1.3. `screens` com `...defaultTheme.screens` mais os sete nomeados.
`container` em 1200px. `borderRadius` com `pill: 50px`, `card: 14px`. `fontFamily` com
`var(--font-inter)` e `var(--font-fragmentMono)`. `plugin(({addUtilities, theme}))` com
`.Typography*`, `.line-height-*`, `.letter-spacing-*`, `.scrollbar-none`.

## TASK 6: Globals, so resets

**Arquivos**: CREATE `src/app/globals.css`
**Verificacao**: `grep -Ec "#[0-9A-Fa-f]{6}" src/app/globals.css` precisa retornar 0
**Descricao**: forma do `Hotsite_DentalUNI_v0/src/app/globals.css`: tres diretivas
`@tailwind`, `@layer base` com `body` e `:focus-visible`, `@layer utilities` com scrollbar.

## TASK 7: Ambiente

**Arquivos**: CREATE `.gitignore`, `.env.example`
**Verificacao**: `ls -a`

---

## Fase 2, copias (protocolo da TASK 0)

## TASK 8: Utilitario de classe

**Arquivos**: COPY `Hotsite_DentalUNI_v0/src/lib/utils.ts` para `src/lib/utils.ts`
**Verificacao**: `bun run typecheck`
**Diff autorizado**: remover `formatCurrency` e `resolveHref`, que sao dominio Dental
(categoria d). `cn` e `isExternal` ficam intactos.

## TASK 9: Sistema de icones

**Arquivos**:
- COPY `Hotsite_DentalUNI_v0/src/scripts/Icon.tsx` para `src/scripts/Icon.tsx`
- COPY `Hotsite_DentalUNI_v0/src/scripts/generateIcons.js` para `src/scripts/generateIcons.js`
- CREATE `public/assets/icons/*.svg` (autorais Aydara, traco `currentColor`)

**Verificacao**: `bun run generate:icons && bun run typecheck`
**Diff autorizado**: em `generateIcons.js`, esvaziar a lista `svgOriginalColors`, cujos 37
nomes sao arquivos do dominio Dental que nao existem aqui (categoria d). `Icon.tsx` fica
byte a byte identico. `IconsList.tsx` **nao se escreve a mao**: e artefato gerado pelo script.
**Icones a desenhar**: `icon-arrow-right`, `icon-arrow-up-right`, `icon-arrow2-down`,
`icon-chevron-left`, `icon-menu`, `icon-close`, `icon-check`, `icon-plus`, `icon-mail`,
`icon-phone`, `icon-pin`, `icon-whatsapp`, `icon-linkedin`, `icon-github`.

## TASK 10: Button

**Arquivos**: COPY `Hotsite_DentalUNI_v0/src/components/ui/Button.tsx` para
`src/components/ui/Button.tsx`
**Verificacao**: `bun run typecheck && bun run lint`
**Diff autorizado**: (a) tokens `bg-red600`→`bg-ink`, `hover:bg-red700`→`hover:bg-neutral-800`,
`text-gray*`→`text-neutral-*`, `border-gray100`→`border-line`, `text-red500`→`text-primary-500`,
`bg-gray200`→`bg-neutral-200`; (b) geometria Insany: `rounded-md`→`rounded-pill`,
`p-[12px_24px]`→`p-[18px_30px]` no `lg`, `p-[8px_16px]`→`p-[9px_12px]` no `sm`,
`w-full`→`w-fit`; (c) `@/scripts/Icon` ja e o path correto. API, props, `useMemo`,
`React.Children.map`, logica de hover e ramo `href` ficam **intactos**.

## TASK 11: Badge e Container

**Arquivos**: COPY `.../ui/Badge.tsx` e `.../ui/Container.tsx`
**Verificacao**: `bun run typecheck && bun run lint`
**Diff autorizado**: (a) tokens de cor; (b) `Container` com `max-w-containerLarge` trocado
pelo container de 1200px do tema.

## TASK 12: Acordeao

**Arquivos**: COPY `.../ui/accordion-primitive.tsx` e `.../ui/accordion.tsx`
**Verificacao**: `bun run typecheck && bun run lint`
**Diff autorizado**: (a) tokens; (c) o `Icon` name para `iconArrrow2Down` gerado aqui;
(d) acrescimo de `aria-expanded`, `aria-controls`, `id` e `role="region"` com
`aria-labelledby`, exigidos por WCAG 2.1 AA e por SPEC R25. Nenhuma outra mudanca.

## TASK 13: Campos de formulario

**Arquivos**:
- COPY `.../ui/FloatingLabelInput.tsx` e `.../ui/DropInput.tsx`
- EXTRACT `src/components/ui/FloatingLabelTextarea.tsx` de
  `Hotsite_DentalUNI_v0/src/components/PageHelp/FormHelp.tsx` linhas 66 a 81
- EXTRACT `src/components/ui/CheckboxField.tsx` de
  `.../PageContratarPlano/StepA4-AccpetTerms.tsx` linhas 87 a 114

**Verificacao**: `bun run typecheck && bun run lint`
**Diff autorizado**: (a) tokens; (d) `aria-invalid` e `aria-describedby` ligando o paragrafo
de erro, exigidos por SPEC R38. As mascaras `cpf`, `cnpj`, `rg`, `cns`, `matricula` ficam no
arquivo, mesmo sem uso aqui: remover seria reescrever.

## TASK 14: Estados, avisos e navegacao auxiliar

**Arquivos**: COPY `.../ui/{Dropdown,LoadingState,ErrorState}.tsx` do Hotsite e
`.../ui/{Alerts,BackButton,Breadcrumbs,FaqItem,RadioButton}.tsx` do Odontolife
**Verificacao**: `bun run typecheck && bun run lint`
**Diff autorizado**: (a) tokens; (c) `@/script/Icon`→`@/scripts/Icon` no Odontolife e
`@/types/...` do dominio Dental para tipos locais em `src/types/`; (d) em `ErrorState`,
trocar `FetchError` por `message: string`, porque `services/api/fetchClient` nao existe aqui.

## TASK 15: Hooks copiados

**Arquivos**: COPY `.../hooks/shared/{useModalControl,useAccordionControl,useResponsiveControl}.ts`
e `.../hooks/{useMediaQuery,useBodyScrollLock}.ts`
**Verificacao**: `bun run typecheck`
**Diff autorizado**: nenhum, salvo import quebrado (categoria c).

---

## Fase 3, contratos e dados (autorais)

## TASK 16: Tipos

**Arquivos**: CREATE `src/types/{project,service,faq,engagement,seo,contact,content}.types.ts`,
`index.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: `Project` com `disclosure`, `authorizationOnFile`, `clientName?`,
`clientLogo?`, `media[]` com `showsClientBrand`. `SafeProject` sem `clientName` e sem
`clientLogo`. `Service` com `slug`, `number`, `title`, `intro`, `applications[]`, `detail`
(`included`, `notIncluded`, `signals`, `extraBlocks[]`). `FaqItem`, `EngagementModel` com
`exclusive`, `SeoRoute`, tipos de campo do formulario.

## TASK 17: Config e navegacao

**Arquivos**: CREATE `src/data/site-config.ts`, `src/data/nav-config.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: secao 0 e secao 1.11 de `CONTEUDO-SITE.md`, literais. Sem `/precos`.

## TASK 18: Servicos

**Arquivos**: CREATE `src/data/services.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: blocos 001 a 004 da secao 1.4 mais paginas 2.1 a 2.4, com `extraBlocks` para
"Sobre aplicacao mobile", "Comeca sempre pelo diagnostico" e "Nosso principio".

## TASK 19: Projetos

**Arquivos**: CREATE `src/data/projects.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: secao 3, literal. Cinco `anonymized`, tres `own_product`, todos com
`authorizationOnFile: false` e sem `clientName`.

## TASK 20: FAQ e modelos

**Arquivos**: CREATE `src/data/faq.ts`, `src/data/engagement-models.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: secoes 1.9 (catorze perguntas integrais) e 1.7 (`extensao-de-time` com
`exclusive: true`).

## TASK 21: Copy da home

**Arquivos**: CREATE `src/data/PageHome/{hero,credibility,why-aydara,problem,
technical-method,final-cta}.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: secoes 1.1, 1.2, 1.5, 1.6, 1.8, 1.10, literais.

## TASK 22: Sobre, contato, legal, SEO, interface

**Arquivos**: CREATE `src/data/PageSobre/about.ts`, `src/data/PageContato/contact-form.ts`,
`src/data/legal.ts`, `src/data/seo.ts`, `src/data/ui-strings.ts`, `src/data/index.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: secoes 4, 5, 6, 7 e 8, literais.

---

## Fase 4, base tecnica (autorais)

## TASK 23: Trava de sigilo

**Arquivos**: CREATE `src/lib/project-disclosure.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: SPEC R28 e R29. Executada cedo porque e a suposicao mais arriscada do plano.

## TASK 24: Infra de request

**Arquivos**: CREATE `src/lib/{rate-limit,mailer,safe-url,csp,index}.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: SPEC R34, R36, R44, R46. `mailer` faz import dinamico de `nodemailer` so com
`CONTACT_SMTP_URL` e `CONTACT_TO`.

## TASK 25: Schema e formatadores

**Arquivos**: CREATE `src/schemas/{contact.schema,index}.ts`, `src/utils/{format,index}.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: SPEC R33. `format` com `formatWhatsAppHref` e `formatIndex` para `(001)`.

## TASK 26: Marca

**Arquivos**: CREATE `src/components/ui/Logo.tsx`, `src/components/ui/SectionHeader.tsx`
**Verificacao**: `bun run typecheck && bun run lint`
**Descricao**: SPEC R18. Unico componente de UI autoral. Espiral fechada de linha continua,
`currentColor`, variantes `horizontal`, `stacked`, `mark`. Proibida figuracao de cachorro.

## TASK 27: Hooks de pagina

**Arquivos**: CREATE `src/hooks/PageHome/useFaqLogic.ts`,
`src/hooks/PageContato/useContactFormLogic.ts`, `src/hooks/shared/index.ts`,
`src/hooks/index.ts`
**Verificacao**: `bun run typecheck`
**Descricao**: `useContactFormLogic` concentra `useForm` com `zodResolver`, `startedAt`,
estado de envio e chamada a `/api/contato`. Nenhum fluxo de `useEffect` dentro de `.tsx`.

---

## Fase 5, layout e paginas

## TASK 28: Chrome

**Arquivos**: CREATE `src/components/layout/{SkipLink,Nav,MobileMenu,Header,Footer}.tsx`
**Verificacao**: `bun run typecheck && bun run lint`
**Descricao**: SPEC R19 a R22. Rodape com as quatro colunas da secao 1.11.

## TASK 29: Layout raiz

**Arquivos**: CREATE `src/app/layout.tsx`
**Verificacao**: `bun run typecheck && bun run lint`
**Descricao**: `next/font/google` com `Inter` e `Fragment Mono` expostos como
`--font-inter` e `--font-fragmentMono`, `metadata` base, JSON-LD de `Organization` com
nonce, `SkipLink`, `Header`, `main id="conteudo"`, `Footer`.

## TASK 30: Componentes compartilhados

**Arquivos**: CREATE `src/components/shared/{FaqList,CtaBlock,EngagementCard,ServiceBlock}.tsx`
**Verificacao**: `bun run typecheck && bun run lint`

## TASK 31: Secoes da home

**Arquivos**: CREATE `src/components/PageHome/{Hero,CredibilityStrip,FeaturedProjects,
Services,WhyAydara,Problem,Engagement,TechnicalMethod,Faq,FinalCta}.tsx`
**Verificacao**: `bun run typecheck && bun run lint`
**Descricao**: SPEC R23 a R27, ritmo visual da tabela C2. `TechnicalMethod` em bloco escuro.
Sem depoimento, sem contador.

## TASK 32: Home

**Arquivos**: CREATE `src/app/page.tsx`
**Verificacao**: `bun run typecheck && bun run lint`

## TASK 33: Projetos

**Arquivos**: CREATE `src/components/PageProjetos/{ProjectCard,ProjectGrid,ProjectDetail}.tsx`,
`src/app/projetos/page.tsx`, `src/app/projetos/[slug]/page.tsx`
**Verificacao**: `bun run typecheck && bun run lint`
**Descricao**: SPEC R28 a R30. Componentes tipados em `SafeProject`.

## TASK 34: Solucoes

**Arquivos**: CREATE `src/components/PageSolucoes/{SolutionHero,ApplicationsGrid,
IncludedList,NotIncludedList,ExtraBlock,SignalsList,SolutionCard}.tsx`,
`src/app/solucoes/page.tsx`, `src/app/solucoes/[slug]/page.tsx`
**Verificacao**: `bun run typecheck && bun run lint`
**Descricao**: SPEC R31 e R32.

## TASK 35: Sobre e legais

**Arquivos**: CREATE `src/components/PageSobre/AboutBlock.tsx`,
`src/components/PageLegal/LegalSection.tsx`, `src/app/sobre/page.tsx`,
`src/app/legal/{privacidade,termos}/page.tsx`
**Verificacao**: `bun run typecheck && bun run lint`

## TASK 36: Formularios e contato

**Arquivos**: CREATE `src/components/forms/{ShortForm,LongForm}.tsx`,
`src/components/PageContato/ContactChannels.tsx`, `src/app/contato/page.tsx`
**Verificacao**: `bun run typecheck && bun run lint`
**Descricao**: SPEC R37 e R38, campos da secao 5 de `CONTEUDO-SITE.md`.

## TASK 37: Endpoint

**Arquivos**: CREATE `src/app/api/contato/route.ts`
**Verificacao**: `bun run typecheck && bun run lint`
**Descricao**: SPEC R35. Superficie sensivel.

---

## Fase 6, plataforma e verificacao

## TASK 38: Proxy com CSP

**Arquivos**: CREATE `src/proxy.ts`
**Verificacao**: `bun run typecheck && bun run lint`
**Descricao**: SPEC R44, na forma do `Portal-Odontolife_Auclan-Design/src/proxy.ts`.

## TASK 39: SEO tecnico

**Arquivos**: CREATE `src/app/{sitemap.ts,robots.ts,opengraph-image.tsx}`
**Verificacao**: `bun run typecheck && bun run lint`

## TASK 40: Paginas de erro

**Arquivos**: CREATE `src/app/not-found.tsx`, `src/app/error.tsx`
**Verificacao**: `bun run typecheck && bun run lint`

## TASK 41: Portao de resultado

**Arquivos**: CREATE `scripts/outcome-gate.ts`
**Verificacao**: `bun scripts/outcome-gate.ts`
**Descricao**: SPEC R48, com a secao de conformidade de copia comparando cada destino do
manifesto R4 contra a origem por `diff`, imprimindo linhas divergentes por arquivo.

## TASK 42: Suite completa

**Arquivos**: MODIFY os que a suite acusar
**Verificacao**: `bun run typecheck && bun run lint && bun scripts/outcome-gate.ts`
**Descricao**: rodar a suite, corrigir o que falhar, montar o relatorio da PARADA UNICA.
Proibido `bun run dev` e `bun run build`.

---

## Auto-review

- [x] Todas as 27 origens confirmadas em disco com contagem de linhas antes de escrever
- [x] Verbo de copia e `cp`, com `diff` vazio obrigatorio antes do ajuste
- [x] Diff autorizado enumerado por TASK, nas quatro categorias de SPEC R3.9
- [x] Sem placeholder, sem "TBD", sem "similar a TASK N"
- [x] Comando de verificacao em toda tarefa
- [x] Suposicao mais arriscada (trava de sigilo) na TASK 23
- [x] Conformidade de copia e **medida** pelo outcome-gate, nao afirmada
- [x] Nenhuma tarefa executa git de escrita
- [x] Verificacao final com typecheck, lint e portao; sem build e sem dev
- [x] Escopo: R1 a R48 cobertos, nada movido para backlog
