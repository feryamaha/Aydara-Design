import type { HeroContent } from "@/types";

/**
 * Copy literal de `claude-design-nova-ui-aydara/Home.dc.html:37-55`.
 *
 * O prototipo desenha o fundo com listras diagonais e a etiqueta "video de fundo,
 * reel de projetos em loop", ou seja um substituto visual do video. O pedido do Fernando
 * manda manter o video (`movie-2.mp4`), e o pedido explicito prevalece sobre o
 * placeholder: R-C5 e R19 da SPEC_002. A trama diagonal fica como camada sobre o video.
 */

export const heroContent: HeroContent = {
  eyebrow: "Aydara · Design & Tecnologia",
  titleLines: [
    "Todo mundo entrega protótipo.",
    "A gente entrega o que sobrevive à produção.",
  ],
  lead: "Design e engenharia na mesma entrega, para empresas que precisam de um site que converte, um sistema que aguenta a operação, ou um software legado que ninguém mais quer tocar.",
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
