---
name: aydara-security-scan
description: >
  Varredura estatica de seguranca do Aydara. O agente le o codigo-fonte e aplica as
  regras de .devin/rules/aydara-security-rules.md (espelho .claude) com busca e
  read_file. Nao usa ferramenta externa. Gera relatorio com findings por severidade.
  Destilada dos padroes do Semgrep para Next.js + TypeScript + React.
---

# Aydara Security Scan

Varredura estatica de seguranca onde o **proprio agente** e o scanner. As regras
estao em `.devin/rules/aydara-security-rules.md` (espelho `.claude/rules/`).

**Anuncio de inicio**: "Estou usando a skill aydara-security-scan para varredura de seguranca."

## Quando usar

- **EXCLUSIVAMENTE sob demanda:** so quando o Fernando solicita explicitamente.
- Pre-deploy ou antes de finishing-branch (se solicitado).
- Apos features que tocam API, CV upload, headers, cookies, scrape/match (fases futuras).
- Como gate pos-Skill 4.5 no pipeline SDD (se solicitado).

## Destino do relatorio

```
Feature-Documentation/SECURITY/SECURITY_SCAN_YYYY-MM-DD_NNN.md
```

## Pre-requisitos

1. Regras em `.devin/rules/aydara-security-rules.md` (ou `.claude/rules/`)
2. Working tree acessivel

## Disciplina epistemica (obrigatoria)

Seguir `.devin/rules/nemesis-epistemic-safety.md` (ou `.claude/rules/`):

- Proibido afirmar "LIMPO"/"SEGURO" sem evidencia observavel nesta sessao.
- Proibido inventar mitigacao.
- Proibido omitir finding para agradar.
- Preferir RISCO a falso negativo.

## Processo (7 fases obrigatorias, sequenciais)

### Fase 1: Declaracao de postura
```bash
git status --short
```

### Fase 2: Carregar regras
Ler `.devin/rules/aydara-security-rules.md` (ou `.claude/rules/`). Confirmar R1..R39.

### Fase 3: Varredura por regras
Para cada regra R1..R39:
1. Buscar o padrao em `app/`, `components/`, `lib/` e configs (`next.config.ts`, etc.).
   Incluir `src/` se existir.
2. Aplicar include/exclude da regra.
3. Confirmar contexto com `read_file` (mitigacao? nosemgrep? FP?).
4. Classificar finding.
5. Regras N/A na fase UI (ex.: API ausente): registrar como N/A, nao como PASS silencioso.

### Fase 4: Verificacao end-to-end (DE-PARA)
Mapear portas de entrada deste projeto:
1. Paginas em `app/[locale]/**` (forms de settings, upload CV UI, filtros).
2. API routes `app/api/**` (se existirem).
3. Headers em `next.config.ts`.
4. Mock data e i18n (sem secrets).
5. Superficies futuras: scrape URLs, CV storage, scheduler.

Para cada porta: input → validacao → sanitizacao → efeito; cenarios de open redirect,
info leak, path traversal em upload, SSRF em scrape.

### Fase 5: Triagem
| Severidade | Acao |
|---|---|
| ERROR | Bloqueante |
| WARNING | Avaliar |
| INFO | Registrar |

### Fase 6: Relatorio
Gravar em `Feature-Documentation/SECURITY/` com VEREDITO no topo:

```
# Relatorio de Seguranca — Aydara

## VEREDITO
**STATUS: [SEGURO | SEGURO COM RESSALVAS | INSEGURO]**
**Fase do produto: [UI scaffold | API | motor | mista]**
...
```

### Fase 7: Trust Ledger (se gate SDD)
```
[data] | ciclo=[SPEC/PLAN ou avulso] | skill=aydara-security-scan | evento=validacao | resultado=[PASS/FAIL] | base=[N ERROR, M WARNING, K INFO]
```

## Limitacoes

- Analise intra-arquivo; dataflow cross-function limitado.
- Nao substitui audit manual nem `bun audit` (SCA).
- Fase UI tem poucas portas de ataque; reavaliar quando API/scrape entrarem.
