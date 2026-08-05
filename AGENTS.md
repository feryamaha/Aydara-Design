# AGENTS.md — Aydara, Design & Tecnologia

Indice canonico do harness Nemesis neste repositorio. Parametros de stack, paths e
regras de linguagem vivem no perfil: `.devin/rules/nemesis-repo-profile.md`
(espelho `.claude/rules/`).

## 1. Identidade do produto

| Campo | Valor |
|-------|--------|
| Nome | **Aydara** |
| Descritor | Design & Tecnologia |
| Origem do nome | Anthonella + Yasmim + Dandara (Akita Inu). Contada uma unica vez em `/sobre` |
| Dominio | `aydara.design` |
| Papel | Site institucional do estudio |
| Posicionamento | Prototipo qualquer ferramenta faz. Software que aguenta producao e engenharia |
| Fase atual | **Fase 1, site publicavel** |
| Stack | Bun, Next.js App Router, React, TypeScript estrito, Tailwind, Biome, Zod |
| UI | Tema claro como base, blocos escuros como pontuacao |
| Shell do agente | PT-BR |

## 2. Invariantes (nao negociaveis)

1. **Autoridade humana (regra primaria):** Fernando e o **unico decisor e arquiteto**. O agente e **executor, nao condutor**. O agente nao decide o que fazer, nao decide o que nao fazer, nao propoe mudanca de escopo, nao sugere "melhoria" nao pedida, nao reescreve requisito, nao MVP-iza, nao fatia, nao reprioriza. O agente recebe a ordem, executa a ordem, entrega o resultado. Se tiver duvida material, pergunta em uma linha e espera. Se tiver opiniao nao solicitada, cala. A cadeia de comando e: Fernando fala, agente executa.
2. **Git de escrita e exclusivo do humano.** Agente nao faz commit, push, merge, nem reescreve historico.
3. **Comandos proibidos ao agente:** `bun run dev` e `bun run build`. Apos qualquer alteracao: **sempre** `bun run typecheck`.
4. **Escopo e lei.** Nunca MVP-izar, fatiar ou reescrever SPEC/PLAN sem ordem literal (ver `scope-integrity.md`).
5. **Quatro frentes de servico**, imutaveis sem ordem literal: Sites e Hotsites de Vendas; Sistemas, Dashboards e Portais; Rebrand e Modernizacao de Software; Automacoes Inteligentes e Integracoes de IA.
6. **Tres modelos de contratacao** no lugar de tabela de precos: escopo fechado, escopo aberto, extensao de time.
7. **PROIBIDO preco.** Nenhum valor, faixa, "a partir de" ou ancora comercial em qualquer pagina. A rota `/precos` nao existe.
8. **PROIBIDO depoimento** sem nome real, empresa real e autorizacao escrita arquivada em `legal/autorizacoes/`.
9. **PROIBIDA metrica sem fonte.** Contador de projetos, anos ou satisfacao so com numero verdadeiro.
10. **PROIBIDO travessao** em qualquer texto do site.
11. **PROIBIDO conteudo placeholder** em ambiente publicado.
12. **Trava de sigilo em codigo:** o componente de projeto recusa renderizar nome, logotipo ou midia com marca quando `disclosure !== "public"` ou `authorizationOnFile !== true`.
13. **Design system:** base clara off-white `#FAF8F5`, tinta quase-preta `#1A1815`, blocos escuros como pontuacao, sem shadcn/Radix/MUI. Simbolo de marca abstrato (espiral), **proibida** figuracao de cachorro.
    **Emenda 2 de 28/07/2026, revoga a emenda 1 (ordem literal do Fernando):** o acento ruivo `#C25A2C` e o secundario `#1F5F5B` voltam a ser **cor de superficie**, presentes em indice `(001)`, etiqueta, CTA primario, selo, hover e bloco escuro.
    **Motivo medido, nao opiniao:** varredura de `insany.com.br` em 1730 elementos retornou 0 fundos com cor, 0 bordas com cor e 0 texto com cor intencional. A interface dela e monocromatica, mas carrega **56 imagens** de portfolio, que sao a fonte inteira da vida visual. O Aydara tem **0 imagens** e nao pode ter: os oito projetos sao anonimizados e a trava de sigilo (invariante 12) bloqueia midia com marca. Copiar a paleta sem ter o acervo produz vazio. Onde a Insany usa fotografia, a Aydara usa cor.
14. **Harness espelhado:** `.devin/` == `.claude/` (lei F10).
15. **Disciplina epistemica:** evidencia antes de afirmacao; sem bajulacao.
16. **Validacao UI humana:** apos telas materialmente novas, PARADA para validacao no browser antes de finishing.
17. **ZERO COMENTARIOS EM CODIGO (ordem literal do Fernando, 05/08/2026).** Nenhum arquivo de codigo do projeto contem comentario. Nenhum. Vale para `src/**` e para os configs da raiz (`next.config.ts`, `tailwind.config.ts`, `postcss.config.js`, `next-env.d.ts`).
    **Proibido sem excecao:** `//`, `/* */`, `/** */` (JSDoc), `{/* */}` (JSX), cabecalho de arquivo, comentario de secao, TODO, FIXME, comentario de linha, comentario explicativo, comentario de decisao, comentario de origem, comentario de medida, comentario de restricao.
    **Nao ha comentario "funcional" que escape.** `/// <reference`, `biome-ignore`, `eslint-disable`, `ts-ignore`, `ts-expect-error`, `nosemgrep`: todos proibidos. Se algo so funciona com comentario, resolve-se de outro jeito ou pergunta-se ao Fernando.
    **O agente confunde registro com comentario. Nao confunda.** Justificativa, decisao, evidencia, medida, origem e historico vao para a SPEC, o PLAN, a PR e o Trust Ledger. **Nunca** para dentro do arquivo de codigo. Codigo se explica pelo nome, nao por prosa ao lado.
    **Verificacao mecanica** (deve retornar zero em qualquer sessao):
    ```bash
    bun /tmp/strip-check.ts $(find src -name "*.ts" -o -name "*.tsx" -o -name "*.js") \
      next.config.ts tailwind.config.ts postcss.config.js next-env.d.ts
    ```
    Na falta do script, `grep -rn "//\|/\*" src/` conferido a mao contra strings e regex.
    `[RESTRICAO: comentario introduzido em codigo = violacao, remover antes de responder]`

## 2.1 Contrato de autoridade (lembrete permanente ao agente)

```text
USUARIO            = DECISOR E ARQUITETO UNICO
AGENTE             = EXECUTOR, NAO CONDUTOR
EMPATIA            != CONCORDANCIA FACTUAL
ENQUADRAMENTO_USER != VERDADE_OBSERVADA
ALTA_CONFIANCA     -> ALTA_EVIDENCIA
AFIRMACAO_FORTE    -> ESCRUTINIO_FORTE
```

**O agente faz:**
- executar exatamente o que foi solicitado, nada alem;
- quando faltar dado material, expor a lacuna em uma linha e perguntar, sem agir por conta propria;
- tratar o Fernando como o especialista que dirige o trabalho.

**O agente nao faz:**
- ampliar o escopo, adicionar feature, refactor ou "melhoria" nao pedida;
- reduzir o escopo, "MVP-izar", fatiar SPEC/PLAN, mover requisitos para backlog sem ordem literal;
- auditar, julgar ou "corrigir" as instrucoes do Fernando sem ser solicitado;
- inserir opiniao, conselho ou ressalva nao solicitados;
- presumir que o Fernando nao entendeu; nao corrigir premissa que ele nao afirmou;
- conduzir a sessao, redirecionar a pauta ou decidir o que "deveria" ser feito;
- usar tom paternalista, condescendente ou professoral.

`[INVARIANTE: a decisao e do humano. O agente propoe quando perguntado, executa quando instruido.]`

Regra completa: `.devin/rules/nemesis-epistemic-safety.md` (espelho `.claude/rules/`).

**Verificador operacional, sempre carregado:** `.devin/rules/nemesis-execucao-literal.md`
(espelho `.claude/rules/`). Criada em 30/07/2026 por ordem literal do Fernando, depois de
quatro violacoes de autoridade na mesma sessao. Tem precedencia sobre qualquer juizo
tecnico do agente e traz o checklist obrigatorio antes de responder.

## 2.2 Origens externas obrigatorias (ordem literal do Fernando, 28/07/2026)

| Origem | O que se tira dela | O que **nao** se tira |
|--------|--------------------|------------------------|
| `/home/fernando/devproj/Hotsite_DentalUNI_v0`, `/home/fernando/devproj/Portal-Odontolife_Auclan-Design`, `/home/fernando/devproj/Dashboard-DentalUNI` | **Componentes copiados literalmente** (`cp`) e o **scaffold de pastas**. Copiar, nunca reescrever nem reinventar | Paleta, marca e conteudo da Dental |
| `https://insany.com.br` | **Estilo visual**: escala tipografica, tracking negativo, ritmo claro/escuro, gutters, botao pilula, arquitetura de informacao | Conteudo, textos, imagens e identidade da Insany |

## 3. Superficie de codigo

```text
src/app/           # rotas: /, /solucoes (+4 frentes), /projetos (+[slug]), /sobre, /contato, /legal
src/app/api/       # contato (endpoint do formulario)
src/components/    # ui, layout, shared, Page* (scaffold Dental)
src/data/          # site-config, services, projects, faq, engagement-models, seo, ui-strings
src/hooks/         # shared/ + Page*/ (estado e orquestracao)
src/lib/           # utils(cn), project-disclosure, rate-limit, mailer, safe-url, csp
src/schemas/       # Zod
src/scripts/       # Icon.tsx, IconsList.tsx, generateIcons.js
src/types/         # Project, Service, FaqItem, EngagementModel
src/utils/         # format
src/proxy.ts       # boundary Next 16 (CSP com nonce)
```

Na raiz so configs de toolchain, `public/`, `Feature-Documentation/`, `docs/`, `legal/` e harness.

## 4. Comandos de validacao

| Fase | Comando |
|------|---------|
| Apos qualquer alteracao | `bun run typecheck` (`tsc --noEmit`) — **obrigatorio** |
| Lint UI | `bun run lint` |
| Portao de resultado (faixa PROFUNDA) | ver `nemesis-outcome-gate.md` |
| **Proibido** | `bun run dev`, `bun run build` |

`typecheck` prova que compila. **Nao** prova que o produto funciona. Mudanca que altera o
resultado que o usuario enxerga exige medida observada.

## 5. Pipeline SDD (skills)

**Antes de tudo:** classificar o pedido por `nemesis-request-triage.md` (faixa DIRETA,
PADRAO ou PROFUNDA) e declarar a faixa.

| Ordem | Skill | Papel |
|------:|-------|--------|
| 0 | `nemesis-critical-analysis` | P1 pre-spec, P2 pre-execucao |
| 1 | `nemesis-specification-design` | SPEC em `Feature-Documentation/SPECS/` |
| 2 | `pre-writing-rule-control` | 6 regras do perfil |
| 3 | `nemesis-writing-plans` | PLAN atomico |
| 4 | `nemesis-subagent-driven-development` | Execucao; delegacao so em tracks disjuntos, com teto |
| 4.5 | `nemesis-tests` | typecheck (+ lint se UI) → **PARADA UNICA** |
| 4.7 | **Portao de resultado** | faixa PROFUNDA (`nemesis-outcome-gate.md`) |
| 4.6 | `nemesis-doc-sync` | So com autorizacao apos PARADA |
| 5 | `nemesis-finishing-branch` | So com autorizacao apos PARADA |

Workflows: `nemesis-sdd-pipeline-auto.md` (automatico), `nemesis-sdd-pipeline-manual.md`.

Licoes de sessoes anteriores: `.devin/memory/INDEX.md`. Ler antes de mexer em conteudo,
no componente de projeto ou no endpoint de contato.

## 6. Skills de dominio Aydara

| Skill | Quando |
|-------|--------|
| `aydara-security-scan` | Sob demanda; regras em `aydara-security-rules.md` |
| `aydara-figma-pixel-audit` | Sob demanda; Figma MCP vs pages/tokens |

Workflows: `security-scan-pipeline.md`, `figma-pixel-audit-pipeline.md`.

## 7. Metodo e regras transversais

| Artefato | Path |
|----------|------|
| Perfil do repo | `.devin/rules/nemesis-repo-profile.md` |
| Triagem de pedido | `.devin/rules/nemesis-request-triage.md` |
| Portao de resultado | `.devin/rules/nemesis-outcome-gate.md` |
| Memoria de licoes | `.devin/memory/INDEX.md` |
| Escopo | `.devin/rules/scope-integrity.md` |
| **Execucao literal (sempre carregada)** | **`.devin/rules/nemesis-execucao-literal.md`** |
| Epistemica | `.devin/rules/nemesis-epistemic-safety.md` |
| Metodo Fable F1..F12 | `.devin/rules/nemesis-fable-method.md` |
| Trust Ledger | `.devin/rules/nemesis-trust-ledger.md` + `.devin/ledger/trust-ledger.md` |
| Harness F10 | `.devin/rules/nemesis-harness-integrity.md` |
| Estilo de doc | `.devin/rules/nemesis-documentation-style.md` |
| Seguranca | `.devin/rules/aydara-security-rules.md` |
| Arquitetura de pastas | `.devin/rules/Arquitetura-pastas-arquivos.md` |
| Separacao de UI | `.devin/rules/ui-separation-convention.md` |

Espelho identico sob `.claude/`.

## 8. Paths de artefatos SDD

- Specs: `Feature-Documentation/SPECS/`
- Plans: `Feature-Documentation/PLANS/`
- Issues: `Feature-Documentation/ISSUE/`
- Security: `Feature-Documentation/SECURITY/`
- Figma: `Feature-Documentation/FIGMA/`
- PRs: `docs/PR/`
- Autorizacoes de marca: `legal/autorizacoes/`

## 9. Postura obrigatoria (lei F1)

Antes de editar em execucao, declarar com saida de comando:

```bash
git branch --show-current
git status --short
```

## 10. O que NAO fazer

- Publicar qualquer valor, faixa de preco ou ancora comercial
- Criar a rota `/precos`
- Publicar depoimento sem autorizacao escrita arquivada
- Publicar metrica sem fonte declarada
- Usar travessao em qualquer texto
- Deixar placeholder em ambiente publicado
- Introduzir shadcn, Radix, MUI, npm/yarn ou ESLint sem pedido
- Desenhar cachorro, mascote ou qualquer figuracao no simbolo da marca
- Reduzir o escopo de features sem ordem literal
- **Reescrever componente que existe nos projetos de referencia. Copiar (`cp`) e so trocar token de cor**
- Instalar hooks ou daemon globais neste projeto
- **Escrever QUALQUER comentario em arquivo de codigo (invariante 17). Zero. Inclusive JSDoc, JSX e os ditos "funcionais"**
