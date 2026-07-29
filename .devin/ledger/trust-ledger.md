# Trust Ledger, Aydara

Registro de confianca por modelo e por tipo de tarefa neste repositorio.
Regra em `.devin/rules/nemesis-trust-ledger.md`. Quem gradua e o Fernando.

## Estado inicial

Repositorio novo, criado em 28 de julho de 2026. Nenhuma entrada graduada ainda.

| Data | Modelo | Tarefa | Faixa | Resultado | Evidencia | Graduado por |
|---|---|---|---|---|---|---|
| | | | | | | |

## Entradas

[2026-07-28] | ciclo=SPEC_001/PLAN_001 | skill=nemesis-subagent-driven-development (TASK 23) | evento=parada-emergencia | resultado=FAIL: generateIcons.js e Icon.tsx reescritos em vez de copiados da origem; corrigido na sessao por cp literal; execucao interrompida por ordem do Fernando | base=Feature-Documentation/ISSUE/ISSUE_001_violacao-copia-componentes-task-23.md

[2026-07-28] | ciclo=SPEC_001/PLAN_001 | skill=nemesis-subagent-driven-development | evento=validacao | resultado=PASS parcial: bun run typecheck exit 0 apos TASKS 1 a 23; TASKS 24 a 46 nao executadas | base=saida literal `$ tsc --noEmit`, exit 0, 28/07/2026

[2026-07-28] | ciclo=SPEC_001v3/PLAN_001v3 | skill=nemesis-specification-design | evento=decisao-humana | resultado=Fernando escolheu "Insany completa, sem acento cromatico". Emenda ao invariante 13 do AGENTS.md gravada: ruivo #C25A2C restrito a hover, foco e selecao; indice, etiqueta e CTA neutros | base=pergunta respondida na sessao de 28/07/2026

[2026-07-28] | ciclo=SPEC_001v3/PLAN_001v3 | skill=nemesis-subagent-driven-development | evento=conformidade-copia | resultado=PASS: 23 arquivos por cp literal; Icon.tsx, Container, accordion, accordion-primitive e 5 hooks com 0 linhas divergentes; demais divergem so em token de cor, import e geometria autorizados | base=saida de `diff` por arquivo, 28/07/2026

[2026-07-28] | ciclo=SPEC_001v3/PLAN_001v3 | skill=nemesis-tests | evento=validacao | resultado=PASS: `bun run typecheck` exit 0; trava de sigilo medida por execucao (anonymized: clientName e clientLogo removidos, midia com marca 2->1, redacted=true; public+auth: midia 2->2, redacted=false) | base=saida literal da sessao

[2026-07-28] | ciclo=SPEC_001v3/PLAN_001v3 | skill=nemesis-tests | evento=validacao-final | resultado=PASS: `bun run typecheck` exit 0; `bun run lint` exit 0 (107 arquivos, 0 erro, 0 aviso); `bun scripts/outcome-gate.ts` exit 0 | base=saida literal da sessao de 28/07/2026

[2026-07-28] | ciclo=SPEC_001v3/PLAN_001v3 | skill=nemesis-outcome-gate | evento=portao-de-resultado | resultado=PASS: copia 23/23 (9 identicos, 14 com diff de token autorizado); trava de sigilo 2 campos + 1 midia -> 0; 9 arquivos de rota = 11 URLs estaticas + 8 de projeto; 8 projetos, 4 servicos, 14 FAQ, 3 modelos; 0 travessao, 0 ancora de preco, 0 placeholder, 0 rota /precos | base=saida literal de scripts/outcome-gate.ts

[2026-07-28] | ciclo=SPEC_001v3 | skill=auditoria-ui | evento=sobreposicao-humana | resultado=Fernando autorizou literalmente rodar o dev server, sobrepondo o invariante 3 do AGENTS.md para esta sessao. Servidor ja rodava na 3000 (PID do Fernando); o agente nao subiu instancia propria | base=ordem literal na sessao de 28/07/2026

[2026-07-28] | ciclo=SPEC_001v3 | skill=auditoria-ui | evento=auditoria-visual | resultado=PASS apos 7 correcoes: display de secao 115.2->144px; hero saiu do display gigante para titulo de secao; titulo de card 24->19px; meta do card mono->Inter 19/600 + ano 12; corpo w400/1.55/-0.01em -> w500/1.45/-0.025em; botao com whitespace-nowrap; bug de hidratacao do nonce no JSON-LD corrigido | base=medicao por getComputedStyle nos dois sites, viewport 1280x720

[2026-07-28] | ciclo=SPEC_001v3 | skill=nemesis-tests | evento=validacao-pos-auditoria | resultado=PASS: typecheck exit 0; lint exit 0 (109 arquivos); outcome-gate exit 0; 12 URLs testadas por HTTP, todas 200 | base=saida literal

[2026-07-28] | ciclo=SPEC_001v3 | skill=destilacao-espelho-visual | evento=achado-decisivo | resultado=Varredura de cor em insany.com.br sobre 1730 elementos: 0 fundos com cor, 0 bordas com cor, 0 texto com cor intencional, 56 imagens, 13750px de altura. A interface e monocromatica e toda a vida visual vem das imagens de portfolio. O Aydara tem 0 imagens por forca da trava de sigilo (invariante 12), logo a paleta monocromatica produz vazio | base=getComputedStyle sobre a pagina inteira

[2026-07-28] | ciclo=SPEC_001v3 | skill=nemesis-postmortem-to-law | evento=emenda | resultado=Emenda 2 ao invariante 13 revoga a emenda 1: ruivo #C25A2C e verde-azulado #1F5F5B voltam a superficie (indice, etiqueta, CTA primario, hover, bloco escuro). Regra derivada: onde a Insany usa fotografia, a Aydara usa cor | base=AGENTS.md invariante 13

[2026-07-28] | ciclo=SPEC_001v3 | skill=auditoria-ui | evento=auditoria-completa | resultado=PASS: scripts/audit-ui.ts nas 12 rotas, 0 ALTA, 0 MEDIA, 0 BAIXA. Verifica h1 unico, landmarks, skip link, lang, title, description, canonica, open graph, img sem alt, input sem label e travessao | base=saida literal

[2026-07-28] | ciclo=SPEC_001v3 | skill=nemesis-tests | evento=validacao-final | resultado=PASS: typecheck exit 0; lint exit 0 (110 arquivos); audit-ui exit 0; outcome-gate exit 0 | base=saida literal
