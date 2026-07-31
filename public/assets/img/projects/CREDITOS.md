# Imagens de capa dos projetos

Origem: **Unsplash** (`images.unsplash.com`).

## Licenca

Unsplash License: uso gratuito, comercial e nao comercial, **sem necessidade de permissao
e sem obrigacao de atribuicao**. Nao permite revender a foto sem alteracao nem montar um
servico concorrente de banco de imagens, o que nao e o caso aqui.

Texto oficial: https://unsplash.com/license

## Arquivos

Baixados em 30 de julho de 2026, em 900px de largura e qualidade 72.

| Arquivo | Categoria | ID de origem no Unsplash |
|---|---|---|
| `sites.jpg` | Sites | `photo-1481487196290-c152efe083f5` |
| `landing-pages.jpg` | Landing pages | `photo-1555421689-491a97ff2040` |
| `sistemas.jpg` | Sistemas | `photo-1467232004584-a241de8bcf5d` |
| `dashboards.jpg` | Dashboards | `photo-1460925895917-afdab827c52f` |
| `app-mobile.jpg` | App mobile | `photo-1526498460520-4c246339dccb` |
| `ia.jpg` | Integracao com IA | `photo-1677442136019-21780ecad995` |

## Criterio de selecao

Doze candidatas foram baixadas e conferidas visualmente numa folha de contato antes da
escolha. Tres foram descartadas por motivo explicito:

- uma tela de celular com icones de Instagram, Facebook e X: **marca de terceiro**, o que
  contraria a mesma disciplina da invariante 12 do `AGENTS.md`;
- um boneco de robo humanoide: leitura kitsch, fora do tom sobrio da marca;
- uma foto de duas pessoas diante de um monitor: generica, nao comunica a categoria.

As seis escolhidas nao mostram marca de terceiro, nao mostram rosto identificavel em
primeiro plano e representam a categoria sem depender de legenda.

## Substituicao

Quando houver imagem real de projeto autorizado, basta trocar o arquivo mantendo o nome.
O componente `ProjectCard` le o caminho por `projectCoverImage` em `src/data/projects.ts`.
