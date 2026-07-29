---
description: Pipeline de varredura de seguranca do Aydara (agente como scanner)
auto_execution_mode: 3
---

# Security Scan Pipeline (Aydara)

Pipeline sequencial que orquestra varredura estatica de seguranca. O agente
(modelo) e o scanner: le o codigo-fonte, aplica regras e devolve um relatorio.
Sem dependencia externa.

## Modo

**Automatico apos invocacao explicita.** Executa todas as fases sem parar para
aprovacao intermediaria. Ao final, apresenta o relatorio e PARA. O Fernando decide.

**REGRA CRITICA 1:** so quando o Fernando solicita explicitamente.
**REGRA CRITICA 2:** 7 fases obrigatorias e sequenciais; nao pular.
**REGRA CRITICA 3:** disciplina epistemica em `.devin/rules/nemesis-epistemic-safety.md`
(espelho `.claude/rules/`). Proibido "SEGURO" sem evidencia; proibido omitir finding.

## Destino do relatorio

```
Feature-Documentation/SECURITY/SECURITY_SCAN_YYYY-MM-DD_NNN.md
```

## Workflow Sequencial

```
INPUT (pedido do Fernando)
  → Fase 1: postura (git status)
  → Fase 2: carregar .devin/rules/aydara-security-rules.md (R1..R39)
  → Fase 3: skill aydara-security-scan (varredura por regra)
  → Fase 4: DE-PARA (pages [locale], CV UI, API se houver, headers, scrape futuro)
  → Fase 5: triagem ERROR/WARNING/INFO
  → Fase 6: relatorio em Feature-Documentation/SECURITY/
  → Fase 7: Trust Ledger (se gate SDD)
  → PARADA — Fernando decide
```

## Invocacao

`/security-scan` ou pedido: "varredura de seguranca", "scan de seguranca",
"procurar vulnerabilidades", "auditar seguranca do codigo".

## Artefatos

| Artefato | Path |
|---|---|
| Workflow | `.devin/workflows/security-scan-pipeline.md` + `.claude/workflows/` |
| Skill | `.devin/skills/aydara-security-scan/SKILL.md` + `.claude/skills/` |
| Rules | `.devin/rules/aydara-security-rules.md` + `.claude/rules/` |
| Trust Ledger | `.devin/ledger/trust-ledger.md` (espelho `.claude/ledger/`) |

## Integracao com SDD

1. Sob demanda (fora do SDD).
2. Gate pos-`nemesis-tests`, antes de finishing (se pedido).
3. Pre-deploy.
