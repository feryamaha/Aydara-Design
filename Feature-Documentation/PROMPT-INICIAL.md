# Prompt inicial, Aydara Design & Tecnologia

> Cole o bloco abaixo, inteiro, na primeira mensagem da sessão limpa aberta no workspace
> `/home/fernando/devproj/Aydara - Design & Tecnologia`.
>
> O harness já está instalado (`.devin/` e `.claude/`, espelhados).
> **Todo o conteúdo do site já está escrito em `CONTEUDO-SITE.md`.**

---

```
Vamos construir o site institucional da Aydara, do zero até publicável.

Execute pelo WORKFLOW AUTOMÁTICO do harness deste repositório:
.devin/workflows/nemesis-sdd-pipeline-auto.md

Leia primeiro, nesta ordem:
  AGENTS.md
  .devin/rules/nemesis-repo-profile.md
  .devin/rules/nemesis-request-triage.md
  CONTEUDO-SITE.md

Classifique como faixa PROFUNDA, declare a faixa e execute.

=====================================================================
REGRA NÚMERO UM: NÃO PERGUNTE, CONSTRUA
=====================================================================

TODO o conteúdo do site já está escrito em CONTEUDO-SITE.md. Cada título,
cada parágrafo, cada item de lista, as catorze respostas do FAQ, os oito
projetos, a página sobre, os textos das páginas legais, os metadados de
cada rota e os textos de interface. Nada ali é rascunho.

Não pergunte conteúdo. Não peça aprovação de texto. Não deixe placeholder.
Não invente texto novo quando o texto já existe no arquivo.

Se algum trecho pontual faltar, escreva no mesmo tom do resto e siga em
frente. Você só para se encontrar contradição real entre o conteúdo e o
perfil do repositório, ou se um comando de verificação falhar duas vezes.

O logotipo você mesmo gera como SVG inline: espiral fechada de linha
contínua, geométrica, sem figuração. Não espere arquivo de designer.

Nada de domínio, registro de marca, autorização de cliente ou métrica de
resultado bloqueia esta construção. O site é feito e roda em localhost.
Publicação é outro assunto e não é seu.

=====================================================================
CONTEXTO DO PRODUTO
=====================================================================

MARCA
Aydara, Design & Tecnologia. Domínio futuro aydara.design.
Origem do nome: Anthonella, Yasmim e Dandara (a Akita Inu). A história é
contada uma única vez, na página /sobre, com o texto que já está escrito.

POSICIONAMENTO
Protótipo qualquer ferramenta faz. Software que aguenta produção é
engenharia. O estúdio vende a distância entre os dois.

REFERÊNCIA DE ESTRUTURA E RITMO
insany.com.br. Copia-se a arquitetura de informação e a forma de
apresentar serviço, nunca o conteúdo nem a identidade visual:
  - Serviços numerados (001 a 004), abrindo com "Quando [dor do cliente]".
  - Cada serviço com uma lista de "Aplicações".
  - Três modelos de contratação no lugar de tabela de preços.
  - CTAs em linguagem de diagnóstico, nunca de compra.
  - Projetos exibidos como título / tipo / ano.
  - FAQ com respostas francas e diretas.
  - Prova (projetos) antes de discurso (serviços).

AS QUATRO FRENTES
  001. Sites e hotsites de vendas
  002. Sistemas, dashboards e portais
  003. Rebrand e modernização de software
  004. Automações inteligentes e integrações de IA

OS TRÊS MODELOS DE CONTRATAÇÃO
  Escopo fechado, escopo aberto, extensão de time.
  "Extensão de time" recebe o selo de formato exclusivo da casa.

=====================================================================
ESTRUTURA A CONSTRUIR
=====================================================================

ROTAS
/                          Início
/solucoes                  Índice das quatro frentes
/solucoes/sites
/solucoes/sistemas
/solucoes/modernizacao
/solucoes/automacoes
/projetos                  Índice
/projetos/[slug]           Oito projetos, dados em CONTEUDO-SITE.md
/sobre
/contato
/legal/privacidade
/legal/termos

MENU: Início, Soluções, Projetos, Sobre, Contato.
A rota /precos NÃO EXISTE.

HOME, ONZE SEÇÕES NESTA ORDEM (conteúdo pronto em CONTEUDO-SITE.md)
 1. Hero
 2. Faixa de credibilidade (setores atendidos, sem logotipo)
 3. Projetos em destaque (três cards)
 4. Serviços (quatro blocos numerados, com "Quando..." e "Aplicações")
 5. Por que a Aydara faz sentido (três cards "Faz sentido quando...")
 6. O problema (dor + quatro diferenciais)
 7. Como trabalhamos (três modelos de contratação)
 8. Método técnico (bloco escuro, seis itens)
 9. FAQ (catorze perguntas, acordeão acessível)
10. Conversão final
11. Rodapé

A seção de depoimentos NÃO EXISTE nesta fase, porque não há depoimento
autorizado. A seção de contadores numéricos também NÃO EXISTE, porque não
há número consolidado verdadeiro. Não crie nenhuma das duas.

=====================================================================
PROIBIÇÕES DURAS (são lei do repositório)
=====================================================================

- NENHUM preço, faixa, "a partir de" ou âncora comercial. Sem rota /precos.
- NENHUM depoimento. Não existe autorizado. Não invente pessoa nem empresa.
- NENHUM contador de anos, projetos entregues ou satisfação. Não invente.
- NENHUM logotipo de cliente. A faixa de credibilidade lista setores.
- NENHUM nome de cliente. Os oito projetos são anonimizados ou próprios.
- PROIBIDO travessão (em dash) em qualquer texto.
- PROIBIDO placeholder ou lorem ipsum.
- PROIBIDO shadcn, Radix, MUI ou qualquer UI kit pesado.
- PROIBIDO desenhar cachorro, orelha, pata, focinho ou mascote.

=====================================================================
IDENTIDADE VISUAL
=====================================================================

PALETA
base       #FAF8F5    superfície  #F0EBE4
tinta      #1A1815    tinta 2     #5F5850
acento 1   #C25A2C    acento 2    #1F5F5B
linha      #E0D9CF    erro        #A32B22

Tema claro como base, com blocos escuros como pontuação entre seções,
alternando para dar ritmo. Não é dark theme.

TIPOGRAFIA
Títulos em grotesca de peso alto (600 a 700), entrelinha apertada.
Corpo na mesma família, peso 400, mínimo 17px desktop e 16px mobile.
Monoespaçada restrita a stack, etiqueta e métrica. Nunca em texto corrido.

SÍMBOLO
Espiral fechada de linha contínua, abstração geométrica da cauda da Akita.
Gere como SVG inline no repositório, em `src/components/ui/Logo.tsx`.
Traço uniforme, geometria pura, sem gradiente e sem efeito.
Entregue as três versões: horizontal, empilhada e símbolo isolado.

=====================================================================
TRAVA DE SIGILO (requisito funcional, verificado no review)
=====================================================================

O componente de projeto DEVE RECUSAR renderizar clientName, clientLogo ou
mídia com showsClientBrand true quando disclosure não for "public" ou
authorizationOnFile não for true.

Nos oito projetos atuais, nenhum é "public": seis são "anonymized" e
três são "own_product". A trava precisa existir mesmo assim, porque ela é
o que garante que um cadastro futuro não vaze marca de cliente.

=====================================================================
FORMULÁRIO
=====================================================================

Campos, opções e mensagens já escritos em CONTEUDO-SITE.md, seção 5.
Curto: nome, e-mail, empresa, "conta o que está travando".
Longo: acrescenta frente de interesse, tamanho da operação, prazo,
estágio da decisão, se já existe algo construído, e origem.

Endpoint em src/app/api/contato/ com Zod .strict() no corpo, rate limiting,
honeypot e verificação temporal contra spam. Sem CAPTCHA de terceiro.
Sem chave de e-mail configurada, o endpoint valida, registra em log
estruturado e devolve sucesso. A integração de envio fica atrás de uma
variável de ambiente opcional e não trava o desenvolvimento.

=====================================================================
REQUISITOS NÃO FUNCIONAIS
=====================================================================

LCP abaixo de 2,5s em 4G. JavaScript da home abaixo de 120KB comprimido.
WCAG 2.1 AA: teclado, foco visível, contraste, marcos semânticos, rótulo
associado e erro ligado por aria-describedby.
Lighthouse acima de 90 nas quatro categorias.
CSP com nonce, HSTS, X-Frame-Options DENY, X-Content-Type-Options nosniff,
Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy
bloqueando câmera, microfone e geolocalização.
SEO: metadados por rota (já escritos), Open Graph com imagem gerada,
sitemap.xml, robots.txt, canônica, JSON-LD de organização e serviço.
Animação subordinada ao orçamento de performance, nunca o contrário.

=====================================================================
ORDEM DE CONSTRUÇÃO
=====================================================================

 1. Bootstrap: package.json, tsconfig, next.config, biome, tailwind
 2. Design tokens em src/data/design-tokens.ts e globals.css
 3. Componentes de base: Button, Card, Badge, Field, Input, Accordion, Logo
 4. Layout: Header, Footer, Nav, skip link
 5. Conteúdo tipado em src/content/ a partir de CONTEUDO-SITE.md
    (site-config, services, projects, faq, engagement-models, seo)
 6. Home, nas onze seções, na ordem acima
 7. Componente de projeto com a trava de sigilo, índice e [slug]
 8. Quatro páginas de solução a partir de um template parametrizado
 9. Página sobre e páginas legais
10. Formulário curto e longo, endpoint, rate limiting, validação
11. SEO, metadados, sitemap, robots, JSON-LD, Open Graph
12. Cabeçalhos de segurança e CSP com nonce
13. Auditoria de acessibilidade e de performance
14. Páginas de erro 404 e 500

=====================================================================
VERIFICAÇÃO
=====================================================================

Após qualquer alteração: bun run typecheck.
Ao mexer em UI: bun run lint.
NUNCA execute bun run dev nem bun run build. Eu rodo o dev server.

Ao terminar, pare na PARADA ÚNICA e me entregue:
  - saída literal do typecheck e do lint
  - lista de rotas construídas
  - confirmação de que nenhuma proibição dura foi violada
  - o que ficou pendente, se ficou
```

---

## Checklist antes de colar

- [ ] Abrir a sessão no workspace `/home/fernando/devproj/Aydara - Design & Tecnologia`
- [ ] Confirmar que `AGENTS.md` e `CONTEUDO-SITE.md` estão na raiz
- [ ] Confirmar que `.devin/` e `.claude/` estão espelhados
