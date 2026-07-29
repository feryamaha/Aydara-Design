---
name: nemesis-specification-design
description: >
  Converte request informal em especificacao tecnica estruturada para o Aydara
  (Next.js / React / TypeScript / next-intl), conforme o perfil do repo. Auto-ativa quando
  Fernando descreve uma necessidade. NUNCA escreva codigo antes do design ser validado.
  No modo autonomo (default) o gate da spec e a analise critica (Skill 0, Ponto 1); a spec
  e gravada sem aguardar aprovacao humana.
---

# Nemesis Specification Design

Converter requests informais em especificacoes tecnicas estruturadas.

> **Texto unico espelhado entre `.devin/` e `.claude/` deste projeto.** Stack, comandos e paths vem do perfil do repo
> (`.devin/rules/nemesis-repo-profile.md`).

**Anuncio de inicio**: "Estou usando a skill nemesis-specification-design para gerar uma especificacao tecnica."

## GATE (por modo)

NAO execute qualquer skill de implementacao e NAO escreva codigo antes do design validado.

- **MODO AUTONOMO (default)**: o gate e AUTOMATICO. Apos gerar a spec, invocar
  `nemesis-critical-analysis` (Ponto 1). Veredito PROSSEGUIR = gravar a spec e seguir o
  pipeline sem pausa. Veredito REJEITAR = ajustar e re-analisar (1 ciclo); segundo REJEITAR =
  parada de emergencia (reportar ao Fernando).
- **MODO SUPERVISIONADO** (so quando o Fernando pedir): apresentar a spec e BLOQUEAR ate
  aprovacao explicita ("sim", "pode", "aprovado", "ok", "prossiga", "continua").

## Processo

### Step 1: Entender Contexto do Projeto

Ler a paisagem do **Aydara** para grounding da analise:

```bash
head -60 AGENTS.md
cat package.json 2>/dev/null
cat .devin/rules/nemesis-repo-profile.md   # ou .claude/rules/
ls app components lib messages public 2>/dev/null
ls Feature-Documentation/SPECS Feature-Documentation/PLANS 2>/dev/null
```

Identificar: stack do perfil, fase (UI vs engine), rotas `[locale]`, design tokens, regras vigentes.

### Step 2: Analisar Request e Gerar Especificacao

Analisar o request de Fernando e gerar a especificacao **COMPLETA** em uma unica passagem.
NAO fazer perguntas socraticas.

**Mapa de traducao (informal → tecnica), exemplos:**
- "nao compila" → "Erro de typecheck/build em <modulo> X"
- "nao roda o typecheck" → "`bun run typecheck` falha em X"
- "ta lento" → "Latencia/performance acima de threshold"
- "nao valida corretamente" → "Regra semantica nao e enforced / schema nao valida"

**Disciplina epistemica:**
- NUNCA tratar framing do usuario como verdade absoluta
- Quando evidencia e ambigua: declarar incerteza na spec
- Fazer assumpcoes razoaveis quando necessario, documentadas em CONTEXT

**Estrutura de especificacao (gerar completa de uma vez):**

1. **REQUEST** — Traducao tecnica da necessidade
2. **CATEGORY** — Bugfix | Feature | Refactor | Infra | Docs
3. **PROBLEM** — Sintomas observaveis somente, SEM hipoteses causais
4. **CONTEXT** — Modulos afetados, sintomas, comportamento esperado, assumpcoes
5. **REQUIREMENTS** — O que deve ser feito (tecnico, na stack do perfil)
6. **FILES INVOLVED** — Paths exatos
7. **RESTRICTIONS** — Limites nao-negociaveis (regras do perfil, compatibilidade)
8. **EXPECTED DELIVERY** — Resultado concreto e verificavel, com os comandos de validacao
   do perfil e o resultado esperado de cada um

**Exemplo (Aydara):**
```
REQUEST: Adicionar ScoreBadge circular com percentual e cor por faixa de match

CATEGORY: Feature

PROBLEM:
- Atual: MatchCard mostra score so como texto
- Esperado: ScoreBadge pill/circular com % e cor (success >= 90, warning 70-89, muted < 70)

CONTEXT:
- Modulos: components/matches/ScoreBadge.tsx, MatchCard.tsx
- Strings: messages/en.json, messages/pt-BR.json
- Assumpcao: tokens success/warning em lib/design-tokens.ts

REQUIREMENTS:
1. ScoreBadge tipado (score: number)
2. Cores por faixa; threshold 90 alinhado ao produto
3. i18n para labels acessiveis
4. typecheck e lint PASS

FILES INVOLVED:
- components/matches/ScoreBadge.tsx (create/modify)
- components/matches/MatchCard.tsx (modify)
- messages/en.json (modify)
- messages/pt-BR.json (modify)

RESTRICTIONS:
- Regras 1-6 do perfil do repo
- Sem kits de UI pesados
- Sem engine de matching real (so apresentacao do numero mock)
- Nao iniciar bun run dev sem autorizacao

EXPECTED DELIVERY:
- ScoreBadge reutilizavel em matches e jobs
- bun run typecheck: PASS
- bun run lint: PASS

VERIFICATION:
$ bun run typecheck
$ bun run lint
```


### Step 2.5: Ler o codigo real dos pontos de contato (obrigatorio, lei F1/F6)

Antes de fechar FILES INVOLVED, ler os arquivos que a spec cita (metodo Fable, F1:
nenhum path citado sem confirmacao no disco; F6: nenhuma assinatura sem grep).
Assumpcoes que nao puderam ser verificadas ficam DECLARADAS na secao CONTEXT.

### Step 3: Validar (gate automatico no modo autonomo)

Invocar `nemesis-critical-analysis` (Ponto 1) sobre a spec gerada.

- **PROSSEGUIR**: seguir para Step 4 (gravar) sem pausa.
- **REJEITAR**: ajustar a spec conforme a justificativa e re-analisar (maximo 1 ciclo).
  Segundo REJEITAR = parada de emergencia: reportar veredito + evidencia ao Fernando.

No modo supervisionado: apresentar a spec ao Fernando e bloquear ate aprovacao.

### Step 4: Salvar Especificacao

Apos veredito PROSSEGUIR (ou aprovacao, no modo supervisionado), salvar no path de specs do
perfil (`Feature-Documentation/SPECS/`), nome
`SPEC_NNN_nome-descritivo.md`, numero auto-increment verificado com `ls` antes de gravar
(nunca assumir).

## Lembrar

- NUNCA escrever codigo antes de design validado (analise critica no autonomo; Fernando no supervisionado)
- Ler o codigo real dos pontos de contato ANTES de fechar a spec (nenhum path inventado)
- Gerar especificacao completa SEM fazer perguntas
- Somente sintomas observaveis, NUNCA hipoteses causais
- Documentar assumpcoes quando fizer inferencias razoaveis
- Responder SEMPRE em PT-BR, escrever specs em PT-BR
- **INTEGRIDADE DE ESCOPO** (`.claude/rules/scope-integrity.md`):
  - NUNCA reescrever uma SPEC existente como "MVP + backlog" sem ordem **literal** do Fernando
  - "Ajuste se estiver errada" = fato/path/contradição — **nao** remover REQUIREMENTS
  - Spec grande: manter completa; execucao parcial e problema de to-do, nao de reescrita
  - Se a SPEC ja existe e o Fernando pede analise: corrigir erros sem cortar features

## Proxima Skill

**Apos spec gravada** (modo autonomo, sem pausa):
1. Invocar `pre-writing-rule-control` para validacao de regras
2. Se validacao PASS: invocar `nemesis-writing-plans`
