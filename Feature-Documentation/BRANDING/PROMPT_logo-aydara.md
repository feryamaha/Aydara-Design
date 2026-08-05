# Prompt: nova logo da Aydara

> Artefato de briefing. Copie o bloco inteiro da seção "Prompt para colar" e rode numa
> sessão do Claude Code **dentro deste repositório**, onde a skill `logo-designer` está
> instalada em `.claude/skills/logo-designer/`.
>
> Se for rodar em outro projeto, instale a skill lá antes:
> `claude plugin add neonwatty/logo-designer-skill`
>
> O briefing abaixo já cumpre a Fase 1, Passo 1 da skill (levantamento de contexto no
> repositório), então a sessão pode ir direto para a exploração de conceitos.

## Origem dos dados do briefing

Tudo que aparece no prompt foi lido deste repositório em 05/08/2026, não de memória:

| Dado | Fonte |
|---|---|
| Paleta em uso | `tailwind.config.ts:16-90` |
| Tipografia | `src/app/layout.tsx:17-29` (Inter e Fragment Mono, via `next/font`) |
| Invariantes de marca | `AGENTS.md` invariante 13, `.claude/rules/nemesis-repo-profile.md` |
| Posicionamento e frentes | `.claude/rules/nemesis-repo-profile.md`, `src/data/projects.ts` |
| Logo atual | `public/assets/img/aydara-logo-black.png` e as três variantes irmãs |

## O que está errado na logo atual

Observações do arquivo, não opinião de estilo:

1. O símbolo é um losango preto sólido com um recorte circular no topo. Quadrado rotacionado
   é das formas mais usadas em marca de estúdio: distintividade baixa.
2. O recorte circular não resolve em nenhuma leitura clara. Lê como mordida ou como lua, e
   nenhuma das duas tem relação com a marca.
3. **O símbolo contradiz a própria documentação.** O perfil do repo descreve a marca como
   "espiral fechada de linha continua, abstracao geometrica da cauda da Akita Inu". O arquivo
   entregue não é uma espiral. Símbolo e documento divergem, e essa contradição precisa ser
   resolvida nesta rodada.
4. Em 16 a 32 px o recorte desaparece e sobra um quadrado preto, indistinguível de qualquer
   outro favicon escuro.
5. O símbolo é preto puro e não toca nenhuma cor da paleta do site.

## Divergência a decidir antes de aprovar

O perfil do repo manda espiral. O arquivo publicado é losango. O prompt abaixo deixa a
direção **aberta** de propósito, para a exploração testar as duas e você escolher com as
peças na frente. Depois de escolhida, o perfil e o `AGENTS.md` precisam ser atualizados para
descrever o que existe de fato.

---

## Prompt para colar

```text
Use a skill logo-designer para redesenhar a logo da Aydara.

Pule a Fase 1 (entrevista): o briefing completo está abaixo, levantado direto do
repositório. Vá para a Fase 2 e gere 5 conceitos distintos.

## A marca

Nome: Aydara
Descritor, sempre ao lado: Design & Tecnologia
Domínio: aydara.design
O que é: estúdio de design e tecnologia em Marília, São Paulo, com atendimento remoto.

Origem do nome: é uma palavra que não existia. Foi formada a partir de três nomes da mesma
casa, Anthonella e Yasmim, filhas do fundador, e Dandara, a Akita Inu da família. É um nome
de família, e a regra da casa é que a história fica na origem, não na fachada.

Posicionamento, na frase do estúdio: fazer parecer pronto ficou fácil, aguentar produção
continua sendo engenharia. O estúdio vende a distância entre o protótipo e o software que
sobrevive.

O que entrega: sites, landing pages, apps mobile e dashboards. Quatro tipos de projeto com
o mesmo processo por trás.

Quem contrata: empresa que já passou da fase de testar uma ideia e precisa de algo que
aguente ser usado todo dia. Decisor técnico ou dono de negócio, não consumidor final.

## Formato pedido

Três entregas, na mesma família:
1. Símbolo isolado, viewBox 512x512, para favicon, avatar e ícone de app.
2. Marca combinada, viewBox 1024x512: símbolo mais a palavra "aydara".
3. Marca combinada com o descritor "DESIGN & TECNOLOGIA" abaixo do nome.

O símbolo precisa funcionar sozinho, sem o texto ao lado.

## Paleta real do site, lida de tailwind.config.ts

Fundo claro (base e paper)   #F7F8FA
Superfície                   #ECEEF3
Linha                        #DADEE7
Tinta principal              #141926
Tinta secundária             #565D6D
Fundo escuro dos blocos      #080B14
Acento azul profundo         #12233E, #1A3054, #24406B
Acento azul claro            #7086AE   (só sobre fundo escuro)
Acento secundário, verde-azulado  #1F5F5B

O site é claro por base, com blocos escuros como pontuação. O acento é azul profundo,
quase preto: sobre fundo escuro ele desaparece, e por isso lá se usa o degrau claro.

A logo precisa de duas versões que funcionem de verdade: uma para fundo claro e uma para
fundo escuro. Não basta inverter a cor, verifique o contraste em cada uma.

## Tipografia do site

Inter, pesos 400, 500, 600 e 700, com tracking negativo forte nos títulos.
Fragment Mono, peso 400, restrita a etiqueta, índice e métrica. Nunca em texto corrido.

O wordmark pode usar uma grotesca com o mesmo caráter da Inter. Converta o texto em <path>
ou use uma família de sistema com fallback genérico, conforme as convenções da skill.

## Restrições duras, não negociáveis

PROIBIDO figuração de cachorro, de mascote ou de qualquer animal reconhecível.
PROIBIDO gradiente decorativo.
PROIBIDO efeito tridimensional, sombra projetada, bisel ou brilho.
PROIBIDO travessão em qualquer texto que acompanhe a marca.
PROIBIDO detalhe fino que desapareça em 32px.

A referência da Akita Inu, se aparecer, entra como abstração geométrica pura. Se um
conceito parecer um cachorro, ele está fora.

## O que a logo atual erra, e que a nova precisa resolver

A marca de hoje é um losango preto sólido com um recorte circular no topo.

1. Quadrado rotacionado é forma comum demais em marca de estúdio. Falta distintividade.
2. O recorte circular não tem leitura clara: parece mordida ou lua, e nenhuma das duas diz
   nada sobre a marca.
3. Em 16 e 32px o recorte some e sobra um quadrado preto, igual a qualquer favicon escuro.
4. O símbolo é preto puro e não usa nenhuma cor da paleta.
5. A documentação do projeto descreve o símbolo como uma espiral fechada de linha contínua,
   abstração da cauda da Akita Inu, e o arquivo publicado não é isso.

## Direções para os 5 conceitos

Cada conceito precisa ser uma ideia diferente, não variação da mesma. Sugestão de reparto,
ajuste se enxergar caminho melhor:

1. Espiral fechada de linha contínua, resolvendo a descrição que a documentação promete e o
   arquivo nunca entregou. Traço grosso o suficiente para sobreviver a 32px.
2. Letreiro geométrico: o "A" de Aydara construído como forma, não como letra tipografada.
3. Três elementos que se encaixam, referência silenciosa aos três nomes que formaram a
   palavra, sem virar ilustração nem contar a história na cara.
4. A ideia de camada: duas ou três formas empilhadas em profundidade plana, que é o que o
   estúdio vende, protótipo por cima, engenharia por baixo.
5. Direção livre, sua aposta autoral. Se achar que o losango pode ser salvo, esta é a vaga
   para provar isso.

## Critério de aprovação

Antes de me apresentar, verifique cada conceito contra estes quatro pontos e me diga o
resultado:

1. Sobrevive a 16, 32 e 48px sem perder identidade?
2. Funciona em uma cor só, chapado, sem depender de cor para ser reconhecido?
3. Alguém que nunca ouviu falar da Aydara consegue descrever o símbolo em cinco palavras?
4. Se eu colocar esse símbolo ao lado de dez marcas de estúdio de design, ele se distingue?

Gere logos/preview.html com a tira de checagem de favicon em 64, 32 e 16px já na primeira
rodada, não só no refino. Descreva cada conceito em uma frase e pergunte qual direção
seguir.
```

---

## Depois de escolher

A skill exporta PNG com `scripts/export.sh`, que precisa de `resvg`, `sharp`, Inkscape ou
librsvg. **Nenhum deles está instalado nesta máquina** (verificado em 05/08/2026: `ffmpeg`
e `resvg` ausentes). Instale um antes do export, ou peça o SVG e converta você mesmo.

Os arquivos a substituir quando a marca fechar:

```text
public/assets/img/aydara-logo-black.png
public/assets/img/aydara-logo-white.png
public/assets/img/aydara-favicon-black.png
public/assets/img/aydara-favicon-white.png
public/icon.png
public/icon-dark.png
```

E depois disso, reconciliar a descrição do símbolo em `AGENTS.md` invariante 13 e em
`.claude/rules/nemesis-repo-profile.md`, que hoje descrevem uma espiral que o arquivo não é.
