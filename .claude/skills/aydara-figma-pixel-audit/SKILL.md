---
name: aydara-figma-pixel-audit
description: >
  Auditoria metrologica Figma vs codigo local do Aydara. Usa MCP Figma (Dev Mode,
  localhost:3845) + leitura de pages/componentes/tokens. Gera tabela OK/gap e veredito
  pixel-perfect. Default: so relatorio; implementacao so com ordem literal do Fernando.
  Workflow: figma-pixel-audit-pipeline.
---

# Aydara Figma Pixel Audit

Auditoria visual **metrologica** (medidas do Figma vs implementacao Next/Tailwind)
onde o **agente** e o auditor. Nao e pipeline SDD de feature; e QA de paridade
visual sob demanda, repetivel nas telas do produto.

**Anuncio de inicio**: "Estou usando a skill aydara-figma-pixel-audit para auditoria
Figma vs local."

## Quando usar

- **Sob demanda:** quando o Fernando pede auditoria Figma, pixel-perfect, paridade
  visual, "auditar tela X contra o Figma", ou invoca o workflow
  `figma-pixel-audit-pipeline`.
- Lote de rotas UI: dashboard `/`, `/jobs`, `/matches`, `/cv`, `/settings` (com locale).
- Apos implementacao de UI, **antes** da validacao humana no browser / finishing.
- Nao substitui validacao humana no browser (gate de produto do perfil).

## Inputs obrigatorios

O pedido deve trazer (ou permitir resolver sem ambiguidade):

| Input | Exemplo |
|-------|---------|
| URL Figma com `node-id` (1 ou N) | `...?node-id=1-1544&m=dev` |
| Path local ou rota | `app/[locale]/page.tsx` ou `/en/jobs` |

Se faltar mapeamento node→rota: declarar a lacuna e perguntar. Nao inventar frame.

**Arquivo Figma de referencia:** o que o Fernando informar no pedido (nao ha frame
canonico fixo no bootstrap do harness).

## Destino do relatorio

```
Feature-Documentation/FIGMA/PIXEL_AUDIT_YYYY-MM-DD_NNN.md
```

Se o pedido for so conversa (sem gravar arquivo), o mesmo formato de saida vale no chat.
Gravar arquivo quando o lote for multi-tela ou o Fernando pedir artefato.

## Pre-requisitos

1. MCP Figma configurado (`~/.grok/config.toml` → `mcp_servers.figma`, URL tipica
   `http://127.0.0.1:3845/mcp`, Dev Mode MCP no Figma Desktop ativo).
2. Working tree legivel; codigo em `app/`, `components/`, `lib/design-tokens.ts`,
   `tailwind.config.ts` / `app/globals.css`.
3. Tokens de UI: design system Aydara (matte black, cinza chumbo).

## Disciplina epistemica (obrigatoria)

Seguir `.claude/rules/nemesis-epistemic-safety.md` (espelho `.devin/rules/`):

- Proibido afirmar "pixel-perfect" sem medidas (metadata ou design_context) **nesta sessao**.
- Proibido inventar node-id, gap ou token nao lido.
- Proibido implementar antes de aprovacao literal (salvo o Fernando pedir "audite e
  implemente" no mesmo pedido).
- Proibido cortar o lote de telas pedido (scope-integrity).
- Calibrar: "estrutura OK" != "pixel-perfect".

## Invariantes de produto (nao violar)

1. Dark theme only; tokens do perfil (sem azul puro como primary).
2. Assets em `public/` referenciados sem prefixo `/public/`.
3. Strings de UI via next-intl (`messages/*`); nao hardcodar copy de produto.
4. Sem git write; sem `bun run dev` e sem `bun run build` (agente).
5. Sem UI kits pesados (shadcn/Radix).
6. Densidade LinkedIn; componentes leves em `components/ui`.

## Processo (8 fases obrigatorias, sequenciais)

### Fase 1: Postura

```bash
git status --short
git branch --show-current
```

Declarar branch e se a tree esta limpa. Nao bloquear so por dirty tree; reportar.

### Fase 2: Preflight MCP Figma

1. `grok mcp list` e/ou `grok mcp doctor figma` (quando disponivel).
2. `search_tool` query `figma` (ou tools MCP ja listadas).
3. Confirmar tools usaveis, tipicamente:
   - `figma__get_metadata`
   - `figma__get_design_context`
   - `figma__get_screenshot` (apoio visual; nao substitui metrologia)
   - `figma__get_variable_defs` (cor/tipo/efeito)

**Se 0 tools ou handshake falhar:** PARAR. Reportar: Figma Desktop + Dev Mode MCP
em `127.0.0.1:3845`. Nao "auditar de memoria" nem so pela URL aberta no browser.

### Fase 3: Mapeamento node → rota → arquivos

Para cada item do lote:

| Coluna | Conteudo |
|--------|----------|
| Figma node-id | `1:1544` (converter `1-1544` → `1:1544` nas tools) |
| Nome no Figma | ex.: "Dashboard" |
| Rota local | `/en` , `/en/jobs`, `/pt-BR/matches` |
| page.tsx | path no disco sob `app/[locale]/` |
| Shell | Header / Sidebar / Footer |
| Componentes | JobCard, ScoreBadge, CvUploader, etc. |

### Fase 4: Metrologia Figma

Por frame (ordem recomendada):

1. **`get_metadata`** no node da tela → XML com `x`, `y`, `width`, `height`.
2. **Calcular gaps** entre irmaos no mesmo eixo.
3. **`get_design_context`** no card/conteudo principal.
4. **`get_variable_defs`** se houver duvida de token.
5. **`get_screenshot`** opcional; falha de screenshot nao aborta se metadata + design_context existirem.

**Scale do projeto:** preferir classes do design system local e tokens em
`lib/design-tokens.ts` / Tailwind em vez de valores magicos soltos.

### Fase 5: Metrologia local

Para cada tela:

1. Ler `page.tsx` completo.
2. Ler componentes usados (ui + layout + dominio).
3. Ler tokens em `lib/design-tokens.ts`, `tailwind.config.ts`, `app/globals.css`.
4. Anotar classes efetivas: gaps, padding, radius, tipografia, cores, max-width.

### Fase 6: DE-PARA e classificacao

| Status | Significado |
|--------|-------------|
| **OK** | Medida/token/copy alinhados (tolerancia: arredondamento 1px se justificado) |
| **gap** | Desvio com evidencia |
| **gap menor** | Desvio fino (2 a 4px, opacity, tracking) |
| **N/A** | Fora do frame |

Criterios minimos por tela:

- Shell (header, nav, locale switcher)
- Cards de resumo / JobCard / MatchCard
- ScoreBadge (>= 90 % visualmente claro em matches)
- Hierarquia tipografica e densidade
- Empty states e skeletons
- Copy via i18n (nao hardcoded) quando o Figma especificar idioma

### Fase 7: Relatorio e veredito

```markdown
# Pixel Audit — Aydara

## VEREDITO
**STATUS por tela:** [PIXEL-PERFECT | QUASE | GAP MATERIAL]
**MCP Figma:** [OK | FALHA]
**Implementacao:** nao executada | pendente de aprovacao

## Mapeamento
| Figma node | Rota | Arquivo |

## Tabelas por tela
| Item | Figma | Local | Status |

## Gaps (prioridade)
1. ...

## Fixes propostos (sem codigo ate aprovacao)
- arquivo → mudanca
```

**Pixel-perfect** so se todos os gaps materiais daquela tela forem OK.
**QUASE** = so gaps menores.
**GAP MATERIAL** = espacamento de secao, radius/cor/copy errados.

### Fase 8: Implementacao (so com ordem literal)

Gatilhos validos: "aprovado", "implemente", "prossiga com os fixes", "ajuste aprovado".

1. Diff minimo: pages primeiro; ui/layout so se o token for transversal.
2. Apos edicao: `bun run typecheck` (obrigatorio) e `bun run lint` se UI.
3. Nunca `bun run dev` / `bun run build`; validacao no browser e do Fernando.

Se o pedido for **so auditoria**, parar apos Fase 7.

## Trust Ledger (opcional)

```
[data] | ciclo=[avulso ou SPEC] | skill=aydara-figma-pixel-audit | evento=validacao | resultado=[PASS/QUASE/FAIL] | base=[N telas, M gaps]
```

## Limitacoes

- MCP depende do Figma Desktop + Dev Mode; sem isso a skill aborta no preflight.
- Nao cobre acessibilidade completa nem testes e2e; so paridade visual/metrica.

## Integracao

- Workflow: `.claude/workflows/figma-pixel-audit-pipeline.md` (espelho `.devin/`).
- Perfil: `.claude/rules/nemesis-repo-profile.md`.
- Indice: `AGENTS.md` (skill de dominio Aydara).
- Espelho harness: lei F10 (`.devin` == `.claude`).
