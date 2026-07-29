---
trigger: always_on
status: active
scope: repo-local
repo: Aydara
last_updated: 2026-07-25
---

# Nemesis: Portao de Resultado (outcome gate)

> Regra do **Aydara**. A mais importante das regras de processo deste harness: define
> o que prova que uma mudanca de faixa PROFUNDA (ver `nemesis-request-triage.md`) funciona,
> alem de compilar.

## Principio

`tsc --noEmit` (`bun run typecheck`) prova que o codigo compila e que os tipos batem. Nao
prova que o produto funciona. Um typecheck verde e perfeitamente compativel com um produto
que nao funciona.

Prova concreta ja ocorrida neste repo: o motor de match do Aydara dava score 58 para
vagas totalmente irrelevantes (piso artificial de `58 + coverage * 42` em `jobs-score.ts`),
o filtro de estado brasileiro nunca retornava nada (`stateCode: null` em quase todas as
fontes), e 6 fontes fabricavam a data de publicacao. Nada disso foi detectado pelo unico
portao existente ate entao, `bun run typecheck`, porque nenhum dos tres defeitos e um erro
de tipo. Ver `.devin/memory/lesson-typecheck-nao-e-portao-de-produto.md` e as duas licoes
irmas para o registro completo.

Toda mudanca de faixa PROFUNDA precisa declarar, antes do finishing, uma **medida
observada** do efeito pretendido, nao apenas a compilacao.

## Formato do portao

Antes/depois, com **numeros reais obtidos por execucao de comando nesta sessao**, nunca
por inferencia, memoria de treinamento ou estimativa.

```
PORTAO DE RESULTADO: [nome da mudanca]

Efeito pretendido: [1 linha, o que deveria melhorar]

ANTES (comando + saida literal):
[comando]
[saida]

DEPOIS (comando + saida literal, apos a mudanca):
[comando]
[saida]

Delta observado: [numero antes -> numero depois, com interpretacao em 1 linha]
```

Se a medida **nao puder ser obtida** (dado indisponivel, comando ainda nao existe, ambiente
sem acesso), isso e declarado explicitamente no relatorio, com o motivo. Omitir a secao do
portao inteira, ou preenche-la so com a metade que compilou, e proibido: a lacuna precisa
aparecer, nao desaparecer.

## Metricas do motor do Aydara

Quando a mudanca toca o motor (agregacao, scoring, filtros, parsing de fontes), o portao
reporta, no minimo:

- **Distribuicao de score**: minimo, mediana, maximo entre as vagas agregadas.
- **Vagas acima do threshold ativo**: quantas passam do threshold configurado (80/90/95,
  conforme `nemesis-repo-profile.md`).
- **Cobertura de `tech[]`**: percentual de vagas com `tech[]` nao vazio.
- **Cobertura de `postedAt` real**: percentual de vagas com `postedAt` extraido da fonte
  (nao carimbado no momento da coleta pelo agregador).
- **Cobertura de `stateCode`**: percentual de vagas com `stateCode` nao nulo.
- **Distribuicao por pais**: contagem de vagas por pais.

Comando canonico do portao do motor: **`bun run calibrate`**
(`scripts/calibrate-match.ts`). Este script esta sendo implementado em paralelo por outro
track; esta regra so o referencia como o comando canonico do portao, nao o implementa.
Ate ele existir, o portao do motor reporta as mesmas metricas via o comando disponivel
mais proximo (ex.: chamada direta a `aggregateRealJobs` + `scoreJobMatch` num script
ad-hoc), com a limitacao declarada.

## Proibicao explicita

Proibido declarar uma feature concluida citando apenas typecheck verde quando a feature
altera o que o usuario ve como resultado (score, filtro, dado exibido, ranking, contagem).
"Typecheck PASS" fecha a garantia de tipo; nao fecha a garantia de produto. As duas
garantias sao independentes e ambas sao exigidas em faixa PROFUNDA.

## Quando este gate entra

- Faixa PROFUNDA (`nemesis-request-triage.md`): obrigatorio, antes do finishing (Skill 5).
- Faixa DIRETA ou PADRAO: nao se aplica por padrao. Se o Fernando pedir explicitamente
  ("mede o efeito disso tambem"), aplica-se mesmo fora da faixa PROFUNDA.

## Relacao com outras regras

- `nemesis-request-triage.md`: decide se a mudanca e faixa PROFUNDA e portanto exige este
  gate.
- `nemesis-epistemic-safety.md`: evidencia_observada acima de inferencia; este gate e uma
  aplicacao concreta desse principio ao resultado do produto, nao so ao raciocinio.
- `AGENTS.md` secao 4: lista `bun run calibrate` como portao de resultado do motor ao lado
  de `bun run typecheck`.
- `.devin/memory/`: licoes que originaram esta regra ficam registradas la, uma por arquivo.
