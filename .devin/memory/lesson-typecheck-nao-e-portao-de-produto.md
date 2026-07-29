# typecheck nao e portao de produto

`tsc --noEmit` verde prova que os tipos batem, nao que o produto entrega o resultado esperado.

**Contexto:** licao trazida de um projeto anterior do Fernando (agregador de vagas com motor
de matching), auditado em julho de 2026.

**Evidencia:** aquele repositorio tinha um unico portao de validacao, o typecheck. Sob ele
passaram tres defeitos simultaneos que tornavam o produto inutil: score com piso artificial
que exibia vaga irrelevante como compativel, filtro de estado que nunca retornava nada
porque quase nenhuma fonte preenchia o campo, e data de publicacao fabricada em seis fontes.
Nenhum dos tres e erro de tipo, entao nenhum foi detectado.

**Como aplicar na Aydara:** mudanca de faixa PROFUNDA exige medida observada do efeito, nao
so compilacao. Neste repositorio isso significa Lighthouse medido, contraste verificado,
navegacao por teclado testada e o endpoint de contato exercitado de ponta a ponta antes de
declarar concluido. Ver `nemesis-outcome-gate.md`.
