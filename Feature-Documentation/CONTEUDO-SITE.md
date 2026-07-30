# CONTEUDO-SITE.md

> Fonte de verdade da copy do site da Aydara.
>
> Esta versao foi **destilada de `claude-design-nova-ui-aydara/`**, o prototipo do Claude
> Design, que e a fonte de verdade de UI, copy, estilizacao, motion e hierarquia. O
> documento reflete o prototipo, nao o contrario (SPEC_002 R52).
>
> Cada bloco aqui tem um espelho tipado em `src/data/`. Trocar um texto e editar os dois.
>
> **Pontuacao:** o prototipo usa travessao em 14 pontos e meia-risca em 1. Aqui e no
> codigo os 15 casos aparecem com virgula, dois-pontos ou "a", conforme a invariante 10 do
> `AGENTS.md` e a regra 1 de `nemesis-documentation-style.md`. Nenhuma palavra mudou.
> A lista dos 15 casos esta na secao 9 da `SPEC_002`.

---

## 0. Dados do estudio

Espelho: `src/data/site-config.ts`

| Campo | Valor |
|---|---|
| Marca | Aydara |
| Descritor | Design & Tecnologia |
| Dominio | aydara.design |
| E-mail | contato.aydara@gmail.com |
| Telefone e WhatsApp | +55 14 99601-0696 |
| Cidade | Marilia, SP |
| LinkedIn | https://www.linkedin.com/in/feryamaha/ |
| GitHub | https://github.com/feryamaha |
| Posicionamento | Prototipo qualquer ferramenta faz. Software que aguenta producao e engenharia. |
| Copyright | © 2026 Aydara. Design & Tecnologia. |

---

## 1. Home

Espelhos: `src/data/PageHome/*`, `src/data/services.ts`, `src/data/engagement-models.ts`,
`src/data/faq.ts`

### 1.1 Hero

- **Etiqueta:** Aydara · Design & Tecnologia
- **Titulo (duas linhas):**
  Todo mundo entrega prototipo.
  A gente entrega o que sobrevive a producao.
- **Apoio:** Design e engenharia na mesma entrega, para empresas que precisam de um site
  que converte, um sistema que aguenta a operacao, ou um software legado que ninguem mais
  quer tocar.
- **Cartao:** Conta o que esta travando no seu projeto. Sem apresentacao comercial, sem
  enrolacao.
- **CTA:** Diagnosticar meu projeto, para `/contato`
- **Rodape do bloco:** Marilia, SP · atendimento remoto no Brasil e fora dele
- **Fundo:** video `movie-2.mp4` em laco, com trama diagonal e veu escuro por cima

### 1.2 Servicos

- **Etiqueta:** O que fazemos
- **Titulo:** Quatro frentes. Uma engenharia por tras de todas.

As quatro frentes, em lista editorial numerada. Texto integral em `src/data/services.ts`.

| Indice | Frente | Etiquetas na Home |
|---|---|---|
| (001) | Sites e hotsites de vendas | Institucionais · Landing pages · One pages · Hotsites de campanha |
| (002) | Sistemas, dashboards e portais | Dashboards · Portais multi-perfil · Sistemas de gestao · Apps mobile |
| (003) | Rebrand e modernizacao de software | Diagnostico tecnico · Refatoracao · Redesenho de UX/UI · Migracao de stack |
| (004) | Automacoes inteligentes e integracoes de IA | Agentes sobre sua base · Extracao de documentos · Automacao de fluxo · Busca semantica |

### 1.3 Quando a Aydara faz sentido

- **Etiqueta:** Por que nos escolher
- **Titulo:** Quando a Aydara faz sentido
- **Apoio:** Criar, evoluir ou destravar um produto digital. Quando isso vira problema, a
  gente entra.

| Etiqueta | Titulo |
|---|---|
| Na pratica · Tempo | Seu time e bom, mas esta sem tempo |
| Na pratica · Risco | O que esta no ar nao aguenta o proximo passo |
| Na pratica · Entrega | Voce precisa de design e engenharia na mesma entrega |

### 1.4 Seu projeto travou

- **Titulo:** Seu projeto travou?
- **Corpo:** Prototipo bonito que nao sustenta producao. Operacao inteira numa planilha.
  Sistema que ninguem quer tocar. Uma tentativa com IA generica, abandonada em duas
  semanas. E aqui que a gente entra.
- **Diferenciais:** design como diferencial competitivo, nao como maquiagem; tecnologia com
  performance medida, nao prometida; autonomia total sobre os entregaveis: o codigo e seu
  desde o primeiro commit; IA onde realmente faz sentido, e regra onde regra resolve melhor.

### 1.5 Como trabalhamos

- **Etiqueta:** Como trabalhamos
- **Titulo:** Metodo claro, adaptado ao seu contexto
- **Apoio:** Nao existe um unico jeito de trabalhar. Existe o jeito certo pro seu contexto.

Os tres modelos ocupam o lugar da tabela de precos (invariantes 6 e 7 do `AGENTS.md`):
escopo fechado, escopo aberto e extensao de time. O terceiro leva o selo
**Exclusivo Aydara**.

### 1.6 O que separa prototipo de produto

- **Etiqueta:** O que vai junto, sempre
- **Titulo:** O que separa prototipo de produto
- **Apoio:** Nao e uma lista de extras. E o que esta incluso em toda entrega, sem isso, o
  software nao sobrevive ao primeiro mes em producao.

Seis itens numerados de 01 a 06: validacao estrita nas fronteiras; seguranca configurada,
nao presumida; autorizacao verificada no servidor; arquitetura em camadas; dependencias
fixadas e atualizadas; documentacao de operacao junto.

### 1.7 FAQ

- **Etiqueta:** Perguntas frequentes
- **Titulo:** Antes de contratar, entenda como funciona

Seis perguntas, integrais em `src/data/faq.ts`: como orcam um projeto; quanto tempo leva;
acesso ao que foi criado; NDA; sistema construido por outra pessoa; o que e a automacao
com IA.

### 1.8 Chamada final

- **Etiqueta:** Vamos conversar
- **Titulo:** Nao precisa ter tudo pronto
- **Apoio:** Conta o que esta travando e a gente destrava junto. Resposta em ate um dia util.
- **CTA:** Diagnosticar meu projeto

---

## 2. Solucoes

Espelho: `src/data/services.ts`

- **Etiqueta:** Solucoes
- **Titulo:** Quatro frentes de trabalho. Um jeito so de fazer.
- **Apoio:** Escolha onde seu projeto trava hoje, cada frente detalha o que entra, o que
  nao entra e os sinais de que e hora de agir.

Cada frente tem rota propria em `/solucoes/[slug]`, com quatro blocos: Aplicacoes, O que
esta incluso, O que nao entra e Sinais de que voce precisa disso. Fecha com o bloco escuro
"Entender o melhor caminho para o seu projeto".

Slugs: `sites`, `sistemas`, `modernizacao`, `automacoes`.

---

## 3. Projetos

Espelho: `src/data/projects.ts`

- **Etiqueta:** Projetos · 2024 a 2026
- **Titulo:** Contextos diferentes, o mesmo padrao de execucao.
- **Apoio:** Portfolio publicado de forma anonimizada por padrao: sigilo e rotina, nao
  excecao.

Oito projetos, todos anonimizados ou produto proprio. Nenhum tem autorizacao de marca
arquivada, logo a trava de sigilo (`src/lib/project-disclosure.ts`, invariante 12) remove
qualquer identificacao de cliente antes de a UI receber o dado.

| Setor | Ano | Tipo |
|---|---|---|
| Saude suplementar odontologica | 2025 | Portal autenticado |
| Odontologia | 2025 | Portal autenticado |
| Saude suplementar odontologica | 2025 | Hotsite de vendas |
| Telemetria de frota | 2024 | Site institucional |
| Investimento em saude | 2024 | Site institucional |
| Educacao musical | 2026 | Aplicacao web |
| Prospeccao e dados | 2026 | Aplicacao com API |
| Recrutamento e dados | 2026 | Motor de dados |

Cada detalhe traz Desafio, Solucao, Entrega e Stack.

---

## 4. Sobre

Espelho: `src/data/PageSobre/about.ts`

Titulo **Aydara**, descritor **Design & Tecnologia**, e cinco blocos: O nome; O que
fazemos; Por que existimos; Como trabalhamos; Onde estamos.

A historia do nome (Anthonella, Yasmim e Dandara) aparece **uma unica vez em todo o site**,
neste bloco. Fecha com "Vamos conversar sobre o seu projeto".

---

## 5. Contato

Espelho: `src/data/PageContato/contact-form.ts`

- **Etiqueta:** Vamos conversar
- **Titulo:** Nao precisa ter tudo pronto
- **Apoio:** Conta o que esta travando e a gente destrava junto. Resposta em ate um dia util.

**Campos:** nome, e-mail, empresa, telefone ou WhatsApp, frente de interesse, mensagem,
tamanho da operacao, prazo pretendido e consentimento de conteudo tecnico por e-mail.

Mais um honeypot escondido e uma marca temporal, que nao sao campos preenchiveis: existem
para recusar robo, sem CAPTCHA de terceiro.

**Sucesso:** "Recebido." seguido de "A gente responde em ate um dia util, no e-mail que
voce informou. Se for urgente, chama no WhatsApp."

**Outro canal:** WhatsApp, e-mail, telefone e Marilia, SP.

---

## 6. Legal

Espelho: `src/data/legal.ts`

Duas rotas reais, `/legal/privacidade` e `/legal/termos`, ambas atualizadas em 28 de julho
de 2026. Privacidade tem oito blocos, termos tem cinco.

---

## 7. SEO

Espelho: `src/data/seo.ts`. Doze rotas com titulo e descricao proprios.

---

## 8. Interface

Espelho: `src/data/ui-strings.ts` e `src/data/nav-config.ts`.

Navegacao: Inicio, Solucoes, Projetos, Sobre, Contato. CTA fixo do header:
**Diagnosticar meu projeto**. A rota `/precos` nao existe.

---

## 9. O que este site NAO tem, por lei do repositorio

- Preco, faixa de valor ou "a partir de", em qualquer pagina (invariante 7)
- Depoimento (invariante 8): nenhum tem nome real, empresa real e autorizacao arquivada
- Metrica sem fonte declarada (invariante 9)
- Travessao (invariante 10)
- Placeholder ou lorem ipsum (invariante 11)
- Logotipo ou nome de cliente (invariante 12)
