---
trigger: always_on
status: active
scope: canonical
last_updated: 2026-07-16
---

# Nemesis: Integridade do Harness (espelho .devin ↔ .claude)

> Regra do **Aydara**. Operacionaliza a lei F10 (harness coerente).
> Neste projeto o espelho e **local**: `.devin/` e `.claude/` devem permanecer alinhados.
> Nao ha segundo repo irmao obrigatorio. Nao instalar hooks/daemon Nemesis globais.

## Lei

```text
.devin/  ==  .claude/   (skills, rules, workflows, ledger de processo)
AGENTS.md            = indice canonico na raiz
~/.grok/hooks        = NAO usar para Defender/pretool deste projeto
```

## Como verificar

```bash
# Na raiz do Aydara
diff -rq .devin .claude --exclude='.DS_Store'
```

Esperado: sem diferencas estruturais (conteudo de processo espelhado).
Arquivos so de um lado = falha de harness (corrigir com `nemesis-harness-sync`).

## O que e espelhado

| Arvore | Conteudo |
|--------|----------|
| `rules/` | perfil, escopo, epistemica, fable, ledger, security rules |
| `skills/` | SDD `nemesis-*`, `pre-writing-rule-control`, `aydara-security-scan`, `aydara-figma-pixel-audit`, `disciplina-epistemica` |
| `workflows/` | sdd manual/auto, security-scan, figma-pixel-audit |
| `ledger/` | trust-ledger |

## O que NAO faz parte do harness de processo

- Codigo de produto (`app/`, `components/`, `lib/`, `messages/`, `public/`)
- `Feature-Documentation/` (artefatos SDD, versionados a parte)
- Skills do usuario em `~/.grok/skills` (intocaveis)
- Daemon/hooks globais de Defender

## Correcao

Se `.devin` e `.claude` divergirem: copiar o lado canonico aprovado (em geral o que o
Fernando editou por ultimo) e sincronizar o outro. Registrar no Trust Ledger se for
ciclo formal.
