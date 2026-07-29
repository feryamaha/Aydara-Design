# Memoria do harness (licoes entre sessoes)

Registro de licoes tecnicas que sobrevivem ao fim de uma sessao. Nao e changelog,
nao e documentacao de feature, nao e o Trust Ledger (que grada confianca de modelo).

## Formato

Um arquivo por licao. Resumo de uma linha no topo, depois o registro completo:

```markdown
# <titulo curto>

<uma linha: a licao em si>

**Contexto:** o que estava sendo feito quando apareceu.
**Evidencia:** o comando, o arquivo:linha ou o numero observado que prova a licao.
**Como aplicar:** o que fazer diferente da proxima vez.
```

## Regras

1. Registrar tanto correcao quanto acerto confirmado, sempre com o porque.
2. Nao duplicar o que o repositorio ja registra (codigo, git log, SPEC, README).
   Licao e o que nao esta escrito em lugar nenhum.
3. Ja existe arquivo cobrindo o assunto? Atualizar aquele, nunca criar irmao.
4. Licao que se provou errada e apagada, nao corrigida no rodape.
5. Toda licao entra como uma linha em `INDEX.md`.
6. Espelhar em `.claude/memory/` (lei F10).
