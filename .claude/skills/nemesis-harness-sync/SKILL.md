---
name: nemesis-harness-sync
description: >
  Verifica e reconcilia o espelhamento do harness (lei F10) entre .devin/ e .claude/
  neste projeto. Divergencia material tem HARD-GATE humano.
---

# Nemesis Harness Sync (lei F10)

Verificar e reconciliar os espelhos `.devin/` ↔ `.claude/` do **Aydara**.

> Procedimento canonico em `.devin/rules/nemesis-harness-integrity.md`.

**Anuncio de inicio**: "Estou usando a skill nemesis-harness-sync para verificar e reconciliar os espelhos do harness."

## Quando invocar

- Apos edicao em arquivo espelhado (mesma sessao).
- No gate F10 do finishing quando ha deriva.
- Sob demanda do Fernando.

## Processo

### Step 1: Verificar

```bash
diff -rq .devin .claude --exclude='.DS_Store'
```

Saida vazia = **ESPELHOS INTEGROS**: reportar e encerrar.

### Step 2: Classificar divergencias

1. Ausencia simples (existe num lado, falta no outro).
2. Versao antiga comprovada (propagar a mais recente).
3. Divergencia material (HARD-GATE: Fernando escolhe o canonico).
4. Item fora do manifest (propor espelhar ou declarar excecao).

### Step 3: Reconciliar

- Classes 1–2: copiar arquivo canonico integral para o outro espelho.
- Classe 3: apresentar diff; BLOQUEAR ate decisao do Fernando.
- Classe 4: propor emenda em `nemesis-harness-integrity.md` (HARD-GATE).

### Step 4: Re-verificar e registrar

Re-rodar Step 1. Registrar no Trust Ledger se ciclo formal.

## Saida

```
## Harness Sync (F10)
Verificacao: [INTEGROS | deriva em N arquivos]
| Arquivo | Classe | Acao |
Re-verificacao: [INTEGROS]
```

## Regras duras

- NUNCA resolver divergencia material em silencio.
- Propagacao por copia integral.
- Git e exclusivo do Fernando.
- Sempre PT-BR.
- Nao instalar hooks/daemon Nemesis globais neste projeto.

## Integracao

**Regra**: `.devin/rules/nemesis-harness-integrity.md`
**Skill relacionada**: `nemesis-trust-ledger-update`
