---
trigger: always_on
status: active
scope: canonical
last_updated: 2026-07-10
incident: SPEC_006_unauthorized_MVP_cut  # origem historica do metodo; aplica-se a este repo
---

# Integridade de Escopo (lei dura — Aydara / Nemesis SDD)

> **NUNCA reduzir, fatiar, “MVP-izar”, repriorizar ou reescrever o escopo** de uma
> ISSUE, SPEC, PLAN ou pedido do Fernando **sem autorização explícita e literal**.
>
> Incidente de origem: o agente reescreveu `SPEC_006` como “MVP + backlog” e
> implementou só o MVP sem o Fernando pedir. Isso é **violação grave**.

## Lei (memorizar)

```text
ESCOPO_HUMANO = LEI
AGENTE        = EXECUTOR DO ESCOPO DADO
GRANDE        != AUTORIZAÇÃO PARA CORTAR
PARCIAL       = TO-DO + EXECUTAR EM FATIAS, SEM MUDAR A SPEC
```

## Proibições absolutas (STOP se sentir vontade de fazer)

| Proibido | Exemplos |
|----------|----------|
| Cortar escopo | “MVP deste ciclo”, “só o essencial”, “backlog o resto” **dentro da SPEC** |
| Reescrever SPEC/PLAN para caber na sessão | Trocar 30 features por 8 “entregáveis” sem ordem |
| Inventar fases que **excluem** requisitos da SPEC | “Fase 1 só” quando a SPEC manda tudo |
| Justificar corte por tempo/cansaço/tamanho | “impossível num ciclo”, “overreach de execução” |
| Critical-analysis que **obriga** MVP | REJEITAR spec grande só por ser grande |
| PLAN que omite requisitos da SPEC | “fora do escopo deste plano” sem autorização |
| Marcar features da SPEC como “done” sem implementar | ou apagar critérios de aceite |

## O que FAZER quando o escopo é grande

1. **Manter** ISSUE/SPEC/PLAN com o escopo completo que o Fernando pediu ou aprovou.  
2. **Criar to-do list** com **todas** as tarefas derivadas da SPEC.  
3. **Executar parcialmente** na sessão (tarefas 1..N), **sem** reescrever a SPEC.  
4. No relatório: “implementado: X, Y; pendente na to-do: Z…”  
5. Se genuinamente impossível continuar (bloqueio técnico): **PARAR e perguntar** — nunca cortar sozinho.

## Autorização explícita (única forma de mudar escopo)

Só vale se o Fernando disser algo **literal** como:

- “reduza o escopo para MVP”
- “implemente só o grupo A”
- “corte B3–B7 desta spec”
- “reprioriza e tira X”

**Não** conta como autorização:

- “prossiga”, “execute o pipeline”, “analise se a spec está boa”
- “ajuste se estiver errada” (ajuste = erro factual/técnico, **não** corte de produto)
- silêncio, tamanho da spec, deadline imaginário, “best practices”

## “Ajuste se a spec estiver errada” — o que pode e o que não pode

| Pode (sem perguntar de novo) | Não pode |
|-----------------------------|----------|
| Corrigir paths/arquivos inexistentes | Remover features do REQUIREMENTS |
| Corrigir fatos do código (“já existe X”) | Mover features para “backlog” na SPEC |
| Corrigir contradições internas da SPEC | Criar “MVP deste ciclo” no lugar da SPEC |
| Completar detalhes técnicos sem mudar intent | Reduzir critérios de aceite |

Se o “ajuste” **remove ou adia** entrega pedida → **STOP**, reportar, aguardar Fernando.

## Gates (critical-analysis / rule-control / writing-plans)

- **REJEITAR** só por: viola invariante de produto, evidência falsa, risco de segurança, paths inventados, incompatível com AGENTS.  
- **NÃO REJEITAR** só porque a SPEC é grande.  
- PLAN deve **cobrir 100%** dos REQUIREMENTS da SPEC (pode ser muitas tasks; execução pode ser multi-sessão).  
- Se a sessão acabar no meio: deixar to-do e SPEC intactas.

## Checklist obrigatório (antes de gravar SPEC/PLAN ou codar)

- [ ] Mantive todos os IDs/features da SPEC/ISSUE?  
- [ ] Não renomeei o trabalho para “MVP” sem ordem?  
- [ ] To-do reflete o escopo completo (mesmo se eu só executar parte agora)?  
- [ ] Se propus corte, foi **pergunta** ao Fernando e **não** commit na SPEC?

`[VIOLAÇÃO = parar, reverter se já alterou a SPEC, reportar ao Fernando]`
