---
name: nemesis-subagent-driven-development
description: >
  Executa plano de implementacao tarefa por tarefa. Pre-flight de postura na entrada.
  O orquestrador verifica cada tarefa ele mesmo rodando o comando de verificacao do
  perfil; revisor independente so entra quando a tarefa toca superficie sensivel ou
  falha duas vezes. Delegacao para subagente reservada a tracks grandes, genuinamente
  independentes e com arquivos disjuntos, teto de 3 simultaneos. Execucao continua
  sem pausas entre tarefas.
---

# Nemesis Subagent-Driven Development

Executar plano de implementacao com verificacao feita pelo proprio orquestrador na maioria
das tarefas, escalando para revisor independente so quando a superficie e sensivel ou a
tarefa ja falhou uma vez.

> **Texto unico espelhado entre `.devin/` e `.claude/` deste projeto.** Comandos de verificacao e regras de stack vem do
> perfil do repo (`.devin/rules/nemesis-repo-profile.md`).

**Principio core**: o orquestrador implementa e verifica a maior parte das tarefas ele
mesmo, rodando o comando de verificacao do perfil apos cada uma. Verificacao dupla por
subagente revisor independente e cara e desnecessaria por padrao: existe so para os dois
casos que realmente justificam o custo, superficie sensivel ou reincidencia de falha.
Delegar para subagente e reservado a tracks grandes e genuinamente independentes; nao e
o modo default de executar uma tarefa.

**Execucao continua**: NAO pause para check-in entre tarefas. Execute as tarefas do plano
sem parar. As unicas razoes para parar sao: BLOQUEADO que voce nao consegue resolver,
ambiguidade que genuinamente impede progresso, todas as tarefas completadas, ou **fim de
capacidade da sessao** (ai reportar o que faltou na to-do, **nunca** reescrever SPEC/PLAN
para "MVP").

**INTEGRIDADE DE ESCOPO** (`.claude/rules/scope-integrity.md`):
- PROIBIDO reduzir o plano ou a SPEC durante a execucao.
- Se a sessao so couber N tasks: executar N, marcar o resto pendente, SPEC/PLAN intactos.
- PROIBIDO inventar "escopo deste ciclo" menor que o PLAN aprovado.

**Anuncio de inicio**: "Estou usando a skill nemesis-subagent-driven-development para executar o plano."

**Pre-requisito**: Um plano aprovado existe no path de plans do perfil.

## Processo

### Step 0: Pre-flight de postura (lei F1, obrigatorio)

Antes da primeira tarefa, declarar a postura observada por comando (nao por suposicao),
conforme o perfil Aydara:
- `git branch --show-current` + `git status --short`.

Registrar a postura no rastreamento. Postura inesperada (ex.: working tree sujo com mudancas
que nao sao suas, branch errada) = parar e reportar antes de tocar em qualquer arquivo.

### Step 1: Carregar e Revisar Plano

Ler o arquivo do plano. Revisar criticamente. Se ha preocupacoes, levanta-las ANTES de
iniciar. Se nenhuma preocupacao, criar rastreamento de tarefas e prosseguir.

### Step 2: Registrar Tarefas

Criar lista de rastreamento (pode ser texto ou interno):

```
[ ] TASK 1: [descricao]
[ ] TASK 2: [descricao]
...
[ ] TASK N: [descricao]
```

### Step 3: Executar Tarefas (Continuo, sem Pausas)

Para CADA tarefa no plano:

#### Phase 3a: Marcar como in_progress
```
[IN] TASK N: [descricao]
```

#### Phase 3b: Implementar

Default: o **orquestrador implementa a tarefa diretamente** (poucas chamadas de ferramenta,
contexto ja carregado, sem custo de handoff). Delegar para subagente so quando a tarefa
se qualifica pelos criterios da secao "Quando delegar" abaixo; nesse caso, o contrato de
handoff e completo (lei F9), pois o subagente nasce sem memoria da conversa:

```
OBJETIVO: [descricao completa da tarefa atomica]
MODULO: [crate/diretorio afetado]
ARQUIVOS (paths exatos): [lista exata de FILES INVOLVED desta tarefa]
CODIGO ESPERADO: [snippet/pseudocodigo do plano, se aplicavel]
INVARIANTES: [regras do perfil que se aplicam: linguagem, areas sensiveis, escopo]
O QUE NAO FAZER: [nao tocar arquivos fora da lista; nao introduzir dependencia nova;
  nao executar git de escrita; nao "aproveitar e melhorar" nada adjacente;
  nao cortar, MVP-izar nem adiar requisitos da SPEC/PLAN]
COMANDO DE VERIFICACAO: [comando por tarefa do perfil]
FORMATO DO RESULTADO: [diff dos arquivos tocados + saida literal da verificacao]
PLANO ORIGINAL: [path do plano]
EFFORT: [low | medium | high | xhigh, ver secao "Effort por tipo de track"]
```

#### Phase 3c: Verificacao

**Default (a maioria das tarefas): o orquestrador verifica ele mesmo.** Roda o comando de
verificacao do perfil apos a tarefa (implementada por ele ou por um subagente delegado) e
le a saida literal. Nao existe segundo agente revisando o mesmo trabalho por padrao: isso
e verificacao duplicada sem ganho de qualidade, so custo.

**Escala para revisor independente somente quando um dos dois gatilhos ocorre:**

1. **Superficie sensivel** (definida no perfil do repo, `nemesis-repo-profile.md` regra 3):
   `app/api/**`, cookies/sessao, motor de scrape/match, secrets/env, headers em
   `next.config.ts`.
2. **Reincidencia**: a mesma tarefa ja falhou uma vez e esta na segunda tentativa.

Nesses dois casos, um subagente revisor distinto do implementador, com contexto isolado,
recebe a tarefa do plano, o diff produzido e o contrato de handoff. O revisor **RODA ele
proprio o comando de verificacao do perfil** (nao confia no relato do implementador) e
confere:
- A implementacao de fato faz o que a tarefa requer, sem arquivo fora do scope.
- Codigo seguro e idiomatico na stack do perfil (TS estrito, next-intl para strings, sem
  any gratuito, tokens do design system, sem UI kits pesados).
- Comando de verificacao do perfil PASS (rodado pelo revisor).
- Nenhuma violacao das regras do perfil.

Fora desses dois gatilhos, revisao por segundo agente e proibida por padrao: adiciona
tokens sem melhorar qualidade quando a tarefa e simples e a superficie e comum.

#### Phase 3d: Resultado

- **Se PASS**: Marcar [✅], prosseguir proxima tarefa (sem pause)
- **Se FAIL**: [❌] Corrigir (pelo orquestrador ou por follow-up subagent com contexto de
  erro), tentar ate 2 vezes. Na segunda tentativa da mesma tarefa, a verificacao escala
  automaticamente para revisor independente (gatilho 2 acima).
- **Se BLOCKED**: [🚫] STOP, reportar a Fernando exatamente o que bloqueou

### Step 4: Procedimento de Bloqueio (hooks / regras do perfil)

Se um hook de IDE ou regra do perfil bloquear uma acao:

1. Ler o motivo do bloqueio
2. Verificar a regra em AGENTS.md e no perfil
3. Corrigir a implementacao (NUNCA contornar desabilitando protecoes)
4. Re-executar a verificacao

Se o bloqueio persistir:
- STOP execucao
- Reportar a Fernando: "Bloqueio em TASK N: [descricao exata]"
- Aguardar instrucoes

### Step 5: Verificacao Final (Apos TODAS as Tarefas)

```bash
bun run typecheck
# bun run lint  quando a mudanca tocou UI
```

`typecheck` (`tsc --noEmit`) deve PASS. **Nao** rodar `bun run build` nem `bun run dev`.
Typecheck verde prova que o codigo compila, nao que o resultado pretendido foi alcancado
(ver `nemesis-outcome-gate.md`): tarefas de faixa PROFUNDA exigem tambem o portao de
resultado antes de fechar.

### Step 6: Report de Execucao

Apos completar TODAS as tarefas:

```
EXECUCAO CONCLUIDA

Postura (pre-flight): [declarada no Step 0]
Tarefas: N/N COMPLETAS
Erros: 0
Bloqueios: 0
Delegadas a subagente: N de N tarefas (motivo por track, ver "Quando delegar")
Escaladas a revisor independente: N (motivo: superficie sensivel | reincidencia)

Verificacao Final (suite do perfil):
  [comando]: PASS
  [comando]: PASS

Resultado: PRONTO PARA nemesis-tests (Skill 4.5), invocar sem pausa
```

## Quando delegar

Delegar para subagente NAO e o modo default de executar uma tarefa do plano. E reservado a:

- **Tracks grandes e genuinamente independentes**: uma investigacao ampla multi-arquivo, ou
  uma implementacao que se divide em partes sem dependencia entre si.
- **Listas de arquivos DISJUNTAS entre tracks**: cada subagente so recebe FILES INVOLVED que
  nenhum outro subagente em voo toca (ver "Paralelismo e conflito de arquivos" abaixo).

**Nao delegar:**
- O que se resolve em poucas chamadas de ferramenta. Se o orquestrador resolve direto mais
  rapido do que escreveria o contrato de handoff, resolve direto.
- Para verificar o proprio trabalho (isso e o antigo two-stage review por default, removido
  desta skill; ver "Phase 3c: Verificacao").
- Uma tarefa atomica isolada do plano so porque "e mais organizado". Se um subagente resolve
  a tarefa, usar um, nao varios.

**Teto de spawn**: no maximo **3 subagentes simultaneos**, salvo ordem literal do Fernando
autorizando mais. Se o plano tem mais de 3 tracks independentes, executar em ondas de ate 3.

**Comunicacao assincrona**: preferir despachar o subagente e continuar outro trabalho
(orquestrador ou outro track) a bloquear esperando a resposta, quando o plano permite.
Para um track que se estende por varias subtarefas relacionadas, preferir um subagente
de vida longa que mantem o contexto entre elas (cache de leitura reaproveitado) a abrir um
agente fresco por subtarefa dentro do mesmo track.

## Paralelismo e conflito de arquivos

Antes de disparar N subagentes em paralelo:

1. O orquestrador declara a **matriz de arquivos por track**: para cada track, a lista
   exata de FILES INVOLVED que ele vai tocar.
2. Confirma **intersecao vazia** entre as listas de todos os tracks que vao rodar ao mesmo
   tempo.
3. Se dois tracks precisam do mesmo arquivo, eles **viram sequenciais**, nunca paralelos.
   Executar um, verificar, so entao disparar o outro.

Disparar subagentes com arquivos sobrepostos em paralelo e proibido: gera condicao de
corrida no working tree e diff dificil de atribuir.

## Effort por tipo de track

Ao delegar (Phase 3b) ou ao decidir o esforco do proprio orquestrador, declarar o `effort`
alinhado ao tipo de tarefa:

| Tipo de track | Effort |
|---|---|
| Mecanico (rename, mover arquivo, ajuste de texto/i18n, formatacao) | low |
| Documentacao (SKILL.md, rules, README, specs) | low a medium |
| Implementacao de feature em superficie comum | high |
| Motor de match/scrape, `app/api/**`, cookies/sessao, secrets/env, headers em `next.config.ts` | xhigh |

`low`/`medium` sao o controle primario de custo e latencia quando a qualidade nao exige
mais; `xhigh` e reservado a trabalho de codigo e agentico exigente (motor e superficies
sensiveis), nao ao volume de texto da tarefa.

## Red Flags (Parar Imediatamente)

- Subagent produz codigo violando regras do perfil
- Mesma tarefa falha 2+ vezes
- Subagent nao consegue encontrar arquivos do plano
- Implementacao diverge significativamente do plano
- Subagent modifica arquivos fora do scope da tarefa
- Dois subagentes em voo declaram intersecao de arquivos (violacao do "Paralelismo e
  conflito de arquivos")
- Mais de 3 subagentes simultaneos sem ordem literal do Fernando
- Revisor nao consegue reproduzir o PASS relatado pelo implementador (quando revisor foi
  acionado)
- Qualquer reescrita de SPEC/PLAN para reduzir features ("MVP", backlog forçado)
- Omitir tasks do PLAN "para entregar algo" sem ordem literal do Fernando

## Lembrar

- Pre-flight de postura ANTES da primeira tarefa (F1)
- Orquestrador implementa e verifica a maioria das tarefas ele mesmo; revisor independente
  so em superficie sensivel ou reincidencia
- Delegacao reservada a tracks grandes, genuinamente independentes, arquivos disjuntos, teto
  de 3 simultaneos
- Subagente delegado nasce sem memoria da conversa: contrato de handoff completo (F9)
- Execucao continua, NAO pause entre tarefas
- PARE somente para blocadores irresoluveis
- Nunca contornar regras de AGENTS.md / perfil
- Responder SEMPRE em PT-BR

## Integracao

**Skill anterior**: `nemesis-writing-plans` (validado pela `nemesis-critical-analysis` Ponto 2)
**Proxima skill apos conclusao**: `nemesis-tests` (Skill 4.5), invocada sem pausa
**Regras relacionadas**: `nemesis-request-triage.md` (faixa do pedido define se esta skill
entra no pipeline), `nemesis-outcome-gate.md` (portao de resultado para faixa PROFUNDA)
