import type { HeroContent } from "@/types";

/**
 * Copy literal de `claude-design-nova-ui-aydara/Home.dc.html:37-55`.
 *
 * O prototipo desenha o fundo com listras diagonais e a etiqueta "video de fundo,
 * reel de projetos em loop", ou seja um substituto visual do video. O pedido do Fernando
 * manda manter o video (`movie-2.mp4`), e o pedido explicito prevalece sobre o
 * placeholder: R-C5 e R19 da SPEC_002. A trama diagonal fica como camada sobre o video.
 */

/**
 * **Slogan trocado em 05/08/2026, ordem literal do Fernando.** O anterior era
 * "Todo mundo entrega prototipo. / A gente entrega o que sobrevive a producao.": ele pediu
 * a frase inteira refeita, sem "a gente", natural, tecnica e autoral, sem filosofia barata.
 *
 * O gancho segue a construcao de contraste lida em `insany.com.br`
 * ("Quando crescer tambem exige simplificar", "Complexidade de produto, simplicidade na
 * experiencia"): a primeira linha concede algo verdadeiro e a segunda cobra o preco disso.
 * Sem primeira pessoa do plural coloquial, sem promessa que nao se mede.
 */

export const heroContent: HeroContent = {
  eyebrow: "Aydara · Design & Tecnologia",
  titleLines: [
    "Fazer parecer pronto ficou fácil.",
    "Aguentar produção continua sendo engenharia.",
  ],
  lead: "Design e engenharia na mesma entrega, para empresas que precisam de um site que explica, uma página que converte, um app que funciona em campo ou um painel em que dê para confiar.",
  cardText:
    "Conta o que está travando no seu projeto. Sem apresentação comercial, sem enrolação.",
  cta: {
    label: "Diagnosticar meu projeto",
    href: "/contato",
  },
  place: "Marília, SP · atendimento remoto no Brasil e fora dele",
  video: {
    src: "/assets/movie/movie-2.mp4",
  },
};
