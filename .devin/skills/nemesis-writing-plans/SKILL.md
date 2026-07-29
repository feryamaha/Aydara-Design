---
name: nemesis-writing-plans
description: >
  Converte especificacao aprovada em plano de implementacao com tarefas atomicas
  (2-5 min cada). Cada tarefa tem paths exatos, codigo completo na stack do perfil do repo
  e comando de verificacao do perfil.
---

# Nemesis Writing Plans

Converter especificacao aprovada em plano de implementacao abrangente com tarefas atomicas.

> **Texto unico espelhado entre `.devin/` e `.claude/` deste projeto.** O comando de verificacao por tarefa e os paths
> vem do perfil do repo (`.devin/rules/nemesis-repo-profile.md`): neste projeto `bun run typecheck`.

**Anuncio de inicio**: "Estou usando a skill nemesis-writing-plans para gerar o plano de implementacao."

**Pre-requisito**: Uma especificacao aprovada existe no path de specs do perfil.

## Processo

### Step 1: Carregar e Revisar Spec

Ler a especificacao aprovada. Identificar:
- O que deve ser construido (REQUEST/REQUIREMENTS)
- Quais modulos serao afetados (FILES INVOLVED)
- Quais restricoes se aplicam (RESTRICTIONS)
- Quais sao os criterios de aceitacao (EXPECTED DELIVERY)

### Step 2: Ler Codigo Fonte Obrigatorio (lei F1)

**OBRIGATORIO**: Ler TODOS os arquivos listados na secao FILES INVOLVED da spec.
Nao gerar plano sem ter lido o codigo real (manifests do modulo, entrypoints, arquivos a
modificar).

### Step 3: Mapear Estrutura de Arquivos

Antes de definir tarefas, confirmar quais arquivos serao criados ou modificados:

```
CREATE: <path exato do arquivo novo>
MODIFY: <path exato do arquivo existente>
TEST:   <path exato do teste>
```

Cada arquivo tem uma responsabilidade clara. Arquivos que mudam juntos vivem juntos.

### Step 4: Decompor em Tarefas Atomicas

**Cada tarefa = 1 arquivo, 1 mudanca, 1 verificacao. Tempo: 2-5 minutos.**

Granularidade:
- Ler arquivo existente = um passo
- Analisar linha de mudanca = um passo
- Implementar mudanca = um passo
- Executar o comando de verificacao por tarefa do perfil = um passo

**Exemplo bom (Aydara):**
```
TASK 1: Tipar variantes do Button
  FILE: components/ui/Button.tsx (CREATE/MODIFY)
  VERIFICACAO: bun run typecheck

TASK 2: Aplicar Button no Header
  FILE: components/layout/Header.tsx (MODIFY)
  VERIFICACAO: bun run typecheck

TASK 3: Usar Header no layout de locale
  FILE: app/[locale]/layout.tsx (MODIFY)
  VERIFICACAO: bun run typecheck && bun run lint
```

**Exemplo ruim**:

```
TASK 1: "Implementar tudo no novo modulo"   ← Muito grande
TASK 2: "TBD — adicionar testes depois"     ← Placeholder
TASK 3: "Similar a TASK 1"                  ← Referencia indireta
```

### Step 5: Escrever o Plano

**Header obrigatorio**:

```markdown
# [Nome da Feature] — Plano de Implementacao

> **Para agentes**: Use nemesis-subagent-driven-development para executar este plano.

**Objetivo**: [Uma sentenca clara]

**Spec**: [path exato da spec, no path de specs do perfil]

**Modulos Afetados**: [diretorios `app/...`, `components/...`, `lib/...`]

**Arquitetura**: [2-3 sentencas sobre abordagem tecnica]

**Tech Stack**: [dependencias relevantes do perfil]

---
```

**Estrutura de tarefa (obrigatoria para TODA tarefa)**:

```markdown
## TASK N: [Descricao curta]

**Modulo**: [diretorio sob app/ | components/ | lib/ | messages/]

**Arquivos**:
- CREATE: `<path exato>`
- MODIFY: `<path exato>` (linhas XXX-YYY)
- TEST:   `<path exato>`

**Verificacao**:
[comando de verificacao por tarefa do perfil]

**Descricao Detalhada**:
[O que fazer, contexto tecnico, padroes do perfil a seguir]

**Implementacao**:
[Codigo completo a ser escrito — NAO deixar placeholders]
```

### Step 6: Sem Placeholders

NUNCA escrever:
- "TBD", "TODO", "implementar depois", "fill in details"
- "Adicionar error handling apropriado" sem codigo real
- "Escrever testes para o acima" sem codigo de teste real
- "Similar a TASK N" — repetir o codigo, tarefas podem ser lidas fora de ordem

Cada tarefa deve ter:
- Codigo **completo** e **exato** na stack do perfil
- Comando de verificacao **exato** (com expected output)
- Assumpcoes **documentadas**

### Step 7: Auto-Review (checklist obrigatorio)

Checklist interno (reprovou em algum item = corrigir o plano antes de seguir):
- [ ] Todos os paths sao exatos e confirmados no disco?
- [ ] Codigo completo em cada tarefa? (sem placeholders)
- [ ] Cada tarefa tem o comando de verificacao do perfil?
- [ ] Ordem faz sentido? (tipos antes de funcoes, entrypoints antes de integracoes, testes
      por ultimo; a suposicao mais arriscada do plano e verificada nas PRIMEIRAS tarefas,
      nao nas ultimas)
- [ ] Nenhuma tarefa executa git write operations?
- [ ] Verificacao final inclui a suite do perfil? (typecheck obrigatorio; lint se UI; sem build/dev)
- [ ] **ESCOPO:** o PLAN cobre **100%** dos REQUIREMENTS / features da SPEC (nenhuma
      feature da SPEC omitida, "MVP-izada" ou movida para backlog sem ordem literal)?
- [ ] **ESCOPO:** nao reescrevi a SPEC para "caber" no plano?

**Se a SPEC for grande:** o plano pode ter dezenas de tasks e a **execucao** desta sessao
pode ser parcial (to-do). O **plano** e a **SPEC** continuam completos.
Ver `.claude/rules/scope-integrity.md`.

**MODO AUTONOMO (default)**: nao ha aprovacao humana aqui. O gate do plano e a
`nemesis-critical-analysis` (Ponto 2), invocada apos a gravacao (Step 8). Veredito
PROSSEGUIR = disparar a execucao sem pausa; REJEITAR = ajustar e re-analisar (1 ciclo);
segundo REJEITAR = parada de emergencia.

**MODO SUPERVISIONADO** (so quando o Fernando pedir): apresentar o plano e bloquear ate
aprovacao explicita ("sim", "pode", "aprovado", "ok", "prossiga", "execute").

### Step 8: Salvar Plano

Salvar em `Feature-Documentation/PLANS/PLAN_NNN_nome-descritivo.md`, numero
auto-increment verificado com `ls` antes de gravar.

## Lembrar

- Ler codigo ANTES de gerar plano — obrigatorio
- Paths exatos SEMPRE
- Codigo completo em cada passo
- Comandos exatos com output esperado
- Tarefas atomicas, sequenciais, verificaveis
- Responder SEMPRE em PT-BR

## Integracao

**Skill anterior**: `pre-writing-rule-control`
**Proxima skill apos aprovacao**: `nemesis-subagent-driven-development`
