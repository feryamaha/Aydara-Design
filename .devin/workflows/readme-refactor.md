---
description: Analisa um projeto e reestrutura o README com banner, licença e documentação completa
---

# Workflow: README Refactor

Reestrutura o README de um projeto através de análise profunda do código, documentação completa e ajustes de licença.

## Pré-requisitos

- O projeto deve ter código-fonte acessível no workspace
- Identificar o caminho absoluto do projeto antes de começar

## Passos

### 1. Análise do projeto

Explorar o projeto de forma sistemática para entender:

- **Stack tecnológica**: ler `package.json`, `requirements.txt`, `Cargo.toml`, ou equivalente
- **Estrutura de diretórios**: listar diretórios principais com `list_dir` e `find_by_name`
- **Arquitetura**: ler arquivos centrais (rotas, libs core, configurações)
- **UI/UX**: analisar páginas, componentes, layouts e fluxo de navegação
- **APIs e integrações**: identificar endpoints, serviços externos, webhooks
- **Segurança**: verificar CSP, rate limiting, validação de input, proxy/middleware
- **Tipos e schemas**: ler definições de tipos, schemas Zod, interfaces

Usar `code_search` para encontrar módulos relevantes quando o projeto é grande.
Ler arquivos em paralelo com `read_file` para acelerar a análise.

### 2. Identificar propósito, funcionalidades e limitações

A partir da análise, extrair:

- **Propósito**: qual problema o projeto resolve e para quem
- **Funcionalidades**: o que o projeto faz, passo a passo
- **Limitações**: o que o projeto NÃO faz (importante para honestidade no README)
- **Fluxo de UI/UX**: como o usuário navega pelas telas

### 3. Construir o README

Escrever o README em markdown estruturado com as seguintes seções (adaptar conforme o projeto):

```markdown
# Nome do Projeto

![Banner](caminho/para/banner.png)

> Tagline concisa descrevendo o projeto

**Demo:** [link-deploy](https://url-do-deploy.vercel.app/)

## O problema
[Descrever a dor que o projeto resolve]

## Como usar
[Passos práticos de uso]

## Stack
[Tecnologias principais com versões]

## Arquitetura
[Visão geral da arquitetura, fluxo de dados]

## Estrutura do projeto
[Árvore de diretórios comentada]

## Fluxo de UI/UX
[Descrição das telas e navegação]

## Configuração
[Variáveis de ambiente, instalação, comandos]

## Segurança
[CSP, rate limiting, validação, etc.]

## O que o projeto NÃO faz
[Limitações honestas]

## Licença
[Tipo de licença com link para arquivo LICENSE]

---

**Author / maintainer:** [@usuario](https://github.com/usuario)

**Networks:** [GitHub] · [LinkedIn] · [X] · [Email]
```

#### Regras de escrita

- **NÃO usar travessões** (—): são um vício de escrita e poluem o texto. Usar dois pontos (:) ou vírgulas.
- **Português do Brasil** para projetos em PT-BR, **inglês** para projetos internacionais.
- **Ser honesto** sobre limitações: a seção "O que NÃO faz" é tão importante quanto a de funcionalidades.
- **Não incluir seção "Para quem é"**: entra em conflito com a seção de limitações.
- **Usar citações de código** com backticks para nomes de arquivos, funções e variáveis.
- **Manter conciso**: preferir bullet points e parágrafos curtos.

### 4. Adicionar imagem de banner

- Verificar se existe uma imagem de capa em `public/assets/img/` ou similar
- Se existir, adicionar no topo do README após o título:

```markdown
![Nome do Projeto](public/assets/img/banner.png)
```

- Se não existir, sugerir ao usuário criar uma imagem de banner

### 5. Configurar licença

#### Padrão recomendado: MIT

Para projetos de portfólio sem intenção comercial ou adoção esperada:

1. Criar arquivo `LICENSE` com o texto padrão da MIT License:

```
MIT License

Copyright (c) [ANO] [NOME DO AUTOR]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

2. Atualizar seção "Licença" no README:

```markdown
## Licença

Distributed under the **MIT License** (see [`LICENSE`](LICENSE)). You are free to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of this software.
```

3. Remover arquivo `NOTICE` se existir (não necessário para MIT)

4. Alterar `private` para `false` em `package.json` (ou equivalente)

#### Alternativa: AGPL-3.0 com dual licensing

Para projetos com adoção esperada ou intenção comercial via licensing:

1. Copiar arquivo `LICENSE` da GNU AGPL v3.0
2. Criar arquivo `NOTICE` com copyright e informação de dual licensing
3. Atualizar seção "Licença" no README com detalhes de dual licensing e contato comercial
4. Alterar `private` para `false` em `package.json`

### 6. Verificação final

- Confirmar que o README não contém travessões (—)
- Confirmar que o `LICENSE` existe e está correto
- Confirmar que `private: false` em `package.json`
- Confirmar que o banner aparece no topo do README
- Confirmar que o link de demo está presente (se aplicável)
- Ler o README completo uma última vez para validar coerência

## Variáveis do usuário

Antes de executar, confirmar com o usuário:

- **Nome do autor** (para copyright na licença)
- **Handles de redes sociais** (GitHub, LinkedIn, X, email)
- **URL de deploy/demo** (se existir)
- **Caminho da imagem de banner** (se existir)
- **Tipo de licença desejada** (MIT por padrão, AGPL se projeto comercial)
