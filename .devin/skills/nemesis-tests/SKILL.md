---
name: nemesis-tests
description: >
  Valida a implementacao apos a Skill 4 no Aydara: typecheck (tsc --noEmit) e lint
  quando aplicavel. Proibido bun run build e bun run dev. Fix autonomo de falhas com
  maximo de 2 tentativas por falha, com reconciliacao de vereditos no Trust Ledger.
  Termina na PARADA UNICA do pipeline (relatorio consolidado + aguardar Fernando).
---

# Nemesis Tests (Validacao Pos-Execucao)

Executar bateria de testes apos implementacao (Skill 4). Ultima fase autonoma do
pipeline: ao final vem a PARADA UNICA (aguardar o Fernando).

> Comandos por fase vem do perfil do repo (`.devin/rules/nemesis-repo-profile.md`).
> Perfil **Aydara**: apos alteracoes, **sempre** `bun run typecheck` (`tsc --noEmit`).
> **NUNCA** `bun run build`. **NUNCA** `bun run dev` (Fernando valida no browser).

**Anuncio de inicio**: "Estou usando a skill nemesis-tests para validar a implementacao."

**Pre-requisito**: Todas as tarefas do PLAN foram completadas (Skill 4 concluida).

## Processo

**Regra geral**: cada comando e executado individualmente. O proximo so roda se o anterior
passou. Se falhar, NAO executar subsequentes — ir para Fase 4 (investigacao).

### Fase 1: Tipos (obrigatorio)

```bash
bun run typecheck
```

Equivale a `tsc --noEmit`. Obrigatorio apos qualquer alteracao de codigo.

- **PASS**: se a mudanca tocou UI, seguir para lint; senao ir a Fase 8 (PARADA UNICA)
- **FAIL**: ir para Fase 4

### Fase 2: Lint (quando UI / pedido do perfil)

```bash
bun run lint
```

- **PASS**: prosseguir para Fase 8 (PARADA UNICA)
- **FAIL**: ir para Fase 4

### Fase 3–7: N/A neste perfil

Reservadas a outros perfis. No Aydara:
`Fases 3-7: N/A (perfil Aydara — sem build/dev no agente)`.

### Fase 4: Investigacao de causa raiz + fix autonomo (se falhou)

1. Ler a saida de erro COMPLETA; corrigir o PRIMEIRO erro.
2. Confirmar causa com evidencia (arquivo/linha).
3. Fix autonomo, escopo minimo, maximo **2 tentativas** por falha.
4. Retestar desde a Fase 1.
5. Apos 2 falhas: **PARADA DE EMERGENCIA** — reportar ao Fernando.
6. Fix fora do escopo da SPEC = parada de emergencia imediata.
7. Reconciliacao de vereditos (F11) se um gate anterior deixou passar o problema.

### Fase 8: PARADA UNICA do pipeline (HARD-GATE humano)

- Tudo passou: (1) `nemesis-trust-ledger-update`; (2) relatorio consolidado; **AGUARDAR Fernando**.
  NAO invocar doc-sync nem finishing sem autorizacao explicita.
- Falha nao fixavel: parada de emergencia com evidencia.

## Saida Esperada

```
VALIDACAO POS-EXECUCAO (perfil: Aydara):
  [PASS] Fase 1 (typecheck / tsc --noEmit)
  [PASS|SKIP] Fase 2 (lint)
  [N/A]  build e dev (proibidos ao agente)
  [OK]   Trust Ledger atualizado

⛔ PARADA UNICA: relatorio consolidado emitido. Aguardando Fernando (validacao no browser).
```

## Integracao

**Skill anterior**: `nemesis-subagent-driven-development` (Skill 4)
**Proximo passo**: PARADA UNICA. Depois, so com autorizacao: `nemesis-doc-sync` e/ou
`nemesis-finishing-branch`.

## Lembrar

- Comandos sequenciais; investigar causa raiz
- Sempre PT-BR
- Integridade de escopo: nao "consertar" cortando a SPEC
