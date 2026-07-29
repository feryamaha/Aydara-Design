---
name: nemesis-doc-sync
description: >
  Trata documentacao como FEATURE. APOS a validacao (Skill 4.5) e ANTES do finishing (Skill 5),
  analisa o git diff da mudanca e decide se a superficie de doc do perfil (README.md,
  Feature-Documentation/, progress.md) precisa ser atualizada. Se nao, segue o fluxo. Se sim,
  reconcilia (codigo = verdade, regra do coeficiente, sem inserir por inserir), com HARD-GATE
  de revisao humana. Garante que a PR sempre contenha a documentacao sincronizada.
---

# Nemesis Doc Sync (documentacao como feature)

> **Texto unico espelhado entre `.devin/` e `.claude/` deste projeto.** Superficie de doc:
> `README.md`, `Feature-Documentation/`, `progress.md`, `docs/PR/`.

## AUTORIZACAO OBRIGATORIA (nunca auto-invocar)

Esta skill **NAO faz parte da fase autonoma do pipeline**. Ela so executa mediante
autorizacao explicita do Fernando, dada na PARADA UNICA (pos-validacao) ou depois dela.
Motivo: e neste ponto que o Fernando decide entre finalizar a entrega ou gerar novas issues
e reiniciar o ciclo. Invocar esta skill sem autorizacao explicita = violacao do pipeline.

**Anuncio de inicio**: "Estou usando a skill nemesis-doc-sync para verificar se a mudanca exige atualizar a documentacao."

**Pre-requisitos**: (1) Skill 4.5 (`nemesis-tests`) concluida — codigo validado, suite do
perfil verde; (2) autorizacao explicita do Fernando para esta skill.

## Por que existe

Documentacao errada deixa o codigo em **check-mate**: o usuario confia na doc, nao no codigo.
Por isso a doc e tratada como **feature** e tem um passo proprio no pipeline, **apos a
validacao e antes do finishing** — assim a **PR sempre inclui a atualizacao de doc**, e nunca
mais "atualiza codigo e esquece a documentacao".

## Processo

### Fase 1: Coletar o que mudou (git diff real)
```bash
git diff --stat
git diff
```
Read-only (git de escrita e exclusivo do Fernando). O diff e a fonte do que mudou.

### Fase 2: GATE DE DECISAO — a mudanca afeta a documentacao publica?

Confronte o diff contra a doc do Aydara. Checklist:
- Contagens/listas de telas e rotas (`/`, `/jobs`, `/matches`, `/cv`, `/settings`, locales).
- Design tokens / marca (matte black, primary chumbo, Inter) se README ou SPECS citam.
- Comandos de build/dev no README (`bun install && bun dev`).
- i18n (chaves em messages, locales suportados).
- Feature nova ou comportamento de UI que o usuario percebe.
- Passos de instalacao / requisitos.
- Harness (F10): mudou `.devin/`, `.claude/` ou `AGENTS.md`? Se sim, `diff -rq .devin .claude`.

Para CADA item afetado, emita um veredito:
- **NAO PRECISA** — o diff nao toca nada documentado, OU a doc ja reflete. Justifique em 1 linha.
- **PRECISA** — liste exatamente o que ficou divergente (doc vs codigo), com `arquivo:linha`.

> **Regra dura: nao inserir doc por inserir.** Bugfix interno, refactor, mudanca de teste etc.
> geralmente NAO exigem atualizacao. So atualize o que a mudanca tornou divergente.

### Fase 3a: Veredito NAO PRECISA
Reporte "a doc ja reflete a mudanca; nada a atualizar" e siga para a Skill 5.

### Fase 3b: Veredito PRECISA — reconciliar (codigo = verdade)

Atualize a doc com disciplina:
- **Codigo e a fonte de verdade.** Verifique cada fato no codigo antes de escrever.
- **Cirurgico:** mude so o que ficou divergente.
- Superficies: `README.md`, `Feature-Documentation/*`, `progress.md` quando aplicavel.

Apresente o diff das mudancas de doc.

### Fase 4: HARD-GATE — revisao humana
Documentacao e feature: BLOQUEIE ate o Fernando aprovar as mudancas de doc. Sem aprovacao,
nao siga para a Skill 5. Respostas validas: "sim", "pode", "aprovado", "ok", "prossiga".

## Saida

- Veredito (PRECISA / NAO PRECISA) e, se PRECISA, as mudancas de doc aplicadas e aprovadas.
- Resultado do check de espelhamento do harness, quando aplicavel.
- Alimenta a Skill 5 (`nemesis-finishing-branch`): a PR ja contem a doc sincronizada no
  git diff.

## Integracao

- **Skill anterior**: `nemesis-tests` (4.5).
- **Proxima skill**: `nemesis-finishing-branch` (5) — a PR agora inclui a documentacao
  atualizada.

## Lembrar

- Documentacao = feature. Doc errada = check-mate.
- GATE de decisao ANTES de editar (nao inserir por inserir).
- Codigo = verdade; doc do perfil sincronizada.
- Mudanca em harness = rodar o procedimento de espelhamento (F10).
- Git e exclusivo do Fernando. HARD-GATE de revisao humana.
- Sempre PT-BR.
