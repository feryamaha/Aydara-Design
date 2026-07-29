---
description: Pipeline de auditoria metrologica Figma vs local (Aydara)
auto_execution_mode: 3
---

# Figma Pixel Audit Pipeline (Aydara)

Pipeline sequencial que orquestra auditoria **pixel-perfect** Figma (MCP Dev Mode)
contra o codigo Next/Tailwind. O agente e o auditor. Nao e SDD de feature.

## Modo

**Automatico apos invocacao explicita**, com **HARD-GATE** apos o relatorio:

1. Fases 1 a 7 da skill `aydara-figma-pixel-audit` rodam sem parar entre telas do lote.
2. **PARADA** com relatorio consolidado (veredito + gaps + fixes propostos).
3. Implementacao (Fase 8 da skill) **somente** se o Fernando aprovar de forma literal.

**REGRA CRITICA 1:** so quando o Fernando solicita explicitamente.
**REGRA CRITICA 2:** fases da skill obrigatorias e sequenciais; nao pular preflight MCP.
**REGRA CRITICA 3:** disciplina epistemica em `.claude/rules/nemesis-epistemic-safety.md`
(espelho `.devin/rules/`). Proibido "pixel-perfect" sem metrologia nesta sessao.
**REGRA CRITICA 4:** integridade de escopo: auditar **todo** o lote pedido (todas as
URLs/nodes); nao fatiar sem ordem literal.

## Destino do relatorio

```
Feature-Documentation/FIGMA/PIXEL_AUDIT_YYYY-MM-DD_NNN.md
```

Relatorio no chat sempre; arquivo em `Feature-Documentation/FIGMA/` quando o lote
tiver 2+ telas ou quando pedido.

## Workflow sequencial

```
INPUT (URLs Figma node-id + rotas/paths locais)
  → Fase 1: postura (git status / branch)
  → Fase 2: preflight MCP Figma (list/doctor + search_tool)
       se FALHA → PARAR e reportar
  → Fase 3: mapeamento node → rota → page + shell + componentes
  → Fase 4: metrologia Figma (metadata + design_context + variables)
  → Fase 5: metrologia local (pages, components, design-tokens, tailwind/globals)
  → Fase 6: DE-PARA OK/gap por tela
  → Fase 7: relatorio + VEREDITO (chat e/ou Feature-Documentation/FIGMA/)
  → PARADA HUMANA — Fernando valida e decide
  → [opcional] Fase 8: implementar gaps aprovados + typecheck + lint
  → [opcional] validacao visual humana no browser
```

## Invocacao

Pedidos tipicos:

- "auditar Figma vs local"
- "pixel-perfect da tela X"
- "rodar figma pixel audit"
- `/figma-pixel-audit` (se o host mapear o comando)

Inputs minimos no pedido:

1. Uma ou mais URLs Figma com `node-id=...`
2. Paths ou rotas locais correspondentes (ex. `/en/jobs`, `app/[locale]/jobs/page.tsx`)

## Artefatos

| Artefato | Path |
|----------|------|
| Workflow | `.claude/workflows/figma-pixel-audit-pipeline.md` + `.devin/workflows/` |
| Skill | `.claude/skills/aydara-figma-pixel-audit/SKILL.md` + `.devin/skills/` |
| Relatorios | `Feature-Documentation/FIGMA/` |
| Tokens UI | `lib/design-tokens.ts`, `tailwind.config.ts`, `app/globals.css` |
| Rotas | `app/[locale]/**` |

## Integracao com SDD e produto

1. **Sob demanda** (fora do SDD), padrao para fechar UI tela a tela.
2. Pos-implementacao de pages, **antes** da validacao UI/UX humana no browser.
3. Nao substitui `nemesis-tests` (typecheck; lint se UI) nem `aydara-security-scan`.
4. Apos Fase 8: typecheck do perfil (sem build/dev); finishing so com autorizacao e apos
   validacao visual humana no browser do Fernando.

## MCP Figma (lembrete operacional)

- Config tipica: `~/.grok/config.toml` → `[mcp_servers.figma]` →
  `url = "http://127.0.0.1:3845/mcp"`, `enabled = true`
- Figma Desktop com **Dev Mode MCP** ativo na mesma porta
- node-id na URL `1-1544` → tool `1:1544`

## Exemplo de lote (UI scaffold)

```
Figma:
  node X:Y → /en (dashboard)
  node X:Z → /en/jobs
  node X:W → /en/matches
Local:
  app/[locale]/page.tsx
  app/[locale]/jobs/page.tsx
  app/[locale]/matches/page.tsx
```
