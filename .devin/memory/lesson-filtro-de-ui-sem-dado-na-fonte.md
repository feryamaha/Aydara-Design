# filtro de UI sem dado na fonte

Filtro ou campo exibido na interface sem o dado correspondente preenchido na origem nao e
feature incompleta, e funcionalidade que retorna vazio sempre.

**Contexto:** projeto anterior expunha as 27 unidades federativas em um filtro enquanto 23
de 26 fontes de dado gravavam o campo como nulo. Selecionar qualquer estado retornava zero
resultado, e isso nunca apareceu como erro.

**Como aplicar na Aydara:** antes de expor qualquer campo derivado de conteudo (setor,
metrica, ano, logotipo de cliente, depoimento), verificar a taxa de preenchimento real na
colecao tipada. Se o dado nao existe para a maioria dos itens, ou o conteudo e completado
antes, ou o campo nao entra na interface.
