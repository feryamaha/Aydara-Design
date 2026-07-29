---
trigger: always_on
status: active
scope: repo-local
repo: Aydara
last_updated: 2026-07-25
---

# Nemesis: Triagem de Pedido (roteamento por faixa)

> Regra do **Aydara**. O pipeline SDD completo (`AGENTS.md` secao 5, skills 0 a 5) e
> obrigatorio quando a mudanca justifica o custo, nao para todo pedido do Fernando por
> igual. Esta regra classifica o pedido em uma de tres faixas e define o pipeline
> correspondente antes de qualquer execucao.

## Por que existe

Sem triagem, uma correcao de uma linha e uma mudanca no motor de match passam pelo mesmo
pipeline de 6 skills, SPEC, PLAN e gates. Isso custa tokens e tempo sem ganho de qualidade
na faixa pequena, e nao substitui o problema oposto: mudanca grande executada sem gate
nenhum. A triagem existe para que o peso do processo seja proporcional ao risco e ao
tamanho real do pedido.

## As tres faixas

### Faixa DIRETA

**O que e**: correcao pontual, ajuste de texto/i18n, renomeacao, bug de uma linha,
pergunta que nao muda codigo.

**Pipeline**: executar direto + `bun run typecheck`. Sem SPEC, sem PLAN, sem subagente.

**Exemplos**: corrigir uma string em `en.json`/`pt-BR.json`, renomear uma variavel, ajustar
um typo, responder "onde fica X no codigo".

### Faixa PADRAO

**O que e**: feature ou correcao que toca de 2 a 6 arquivos numa superficie NAO sensivel
(fora de `app/api/**`, cookies/sessao, motor de scrape/match, secrets/env, headers em
`next.config.ts`).

**Pipeline**: SPEC curta + execucao direta pelo orquestrador + `bun run typecheck` (+
`bun run lint` se tocou UI). Subagente so se houver tracks disjuntos (ver "Quando delegar"
em `nemesis-subagent-driven-development`).

**Exemplos**: novo componente de UI que consome dado ja existente, ajuste de layout em
2 a 3 paginas, novo campo derivado em um hook existente.

### Faixa PROFUNDA

**O que e**: motor de match/scrape, superficie sensivel (`app/api/**`, cookies/sessao,
secrets/env, headers em `next.config.ts`), mudanca multi-arquivo ampla, ou qualquer coisa
que altere o resultado que o usuario final enxerga (score, filtro, dado exibido, resultado
de busca).

**Pipeline**: SDD completo (`AGENTS.md` secao 5, skills 0 a 5) **+ portao de resultado
obrigatorio** (`nemesis-outcome-gate.md`) antes do finishing.

**Exemplos**: mudar peso do score, adicionar fonte de vagas, alterar o filtro de estado,
tocar auth HMAC, mudar headers de seguranca, alterar o parser de `postedAt`.

## Como classificar

A classificacao e **declarada pelo agente no inicio da resposta**, antes de qualquer edicao,
em uma linha:

```
Faixa: [DIRETA | PADRAO | PROFUNDA], motivo em 1 linha
```

Criterio de desempate: se o pedido tem qualquer trecho que se qualifica como PROFUNDA
(toca superficie sensivel ou muda o que o usuario ve como resultado), a faixa do pedido
inteiro e PROFUNDA, mesmo que o resto pareca pequeno.

Duvida genuina entre duas faixas adjacentes: classificar na faixa mais alta. Custo de
processo a mais e reversivel; gate pulado numa mudanca que precisava dele, nao.

## Sobreposicao pelo Fernando

O Fernando pode sobrepor a classificacao do agente com uma frase literal, em qualquer
direcao:

- Subir a faixa: "trata isso como PROFUNDA", "quero SPEC pra isso", "roda o pipeline
  completo".
- Descer a faixa: "isso e direto, so corrige", "sem SPEC, so faz".

Sobreposicao do Fernando prevalece sobre a classificacao do agente. Fora isso, o agente
nao pede confirmacao da faixa: classifica, declara, e segue.

## Relacao com outras regras

- `nemesis-outcome-gate.md`: define o formato do portao de resultado exigido em faixa
  PROFUNDA.
- `scope-integrity.md`: a faixa nao autoriza cortar escopo do pedido; ela so define o
  processo, nao reduz o que foi pedido.
- `nemesis-subagent-driven-development/SKILL.md`: mesmo em faixa PADRAO ou PROFUNDA,
  delegacao a subagente segue os criterios de "Quando delegar" daquela skill, nao a faixa
  por si so.
