import type { AboutSection, CtaLink } from "@/types";

/**
 * Copy literal de `claude-design-nova-ui-aydara/Sobre.dc.html:20-52`.
 *
 * A historia do nome aparece **uma unica vez em todo o site**, no bloco "O nome"
 * (perfil do repo, secao Identidade). Substituicoes de pontuacao da R-C1: itens 13 e 14
 * (travessao para dois-pontos em "O que fazemos" e em "Como trabalhamos").
 *
 * O bloco "O nome" e o unico texto do site em primeira pessoa, porque narra a origem
 * familiar da marca. A regra `nemesis-documentation-style.md` governa a documentacao do
 * harness, nao a copy assinada do estudio.
 */

export const aboutEyebrow = "Sobre";
export const aboutTitle = "Aydara";
export const aboutDescriptor = "Design & Tecnologia";

export const aboutSections: readonly AboutSection[] = [
  {
    id: "o-nome",
    heading: "O nome",
    paragraphs: [
      "Aydara é uma palavra que não existia. Vem de Anthonella e Yasmim, minhas filhas, e de Dandara, a Akita Inu que dorme embaixo da mesa enquanto o código é escrito. É um nome de família, e ele fica onde nome de família deve ficar: na origem, não na fachada.",
    ],
  },
  {
    id: "o-que-fazemos",
    heading: "O que fazemos",
    paragraphs: [
      "Construímos sites, sistemas, portais e automações com IA. Também entramos em software que já existe para modernizar sem parar a operação. Design e engenharia na mesma entrega: separar as duas coisas é o que produz interface bonita que não sustenta produção, e sistema sólido que ninguém consegue usar.",
    ],
  },
  {
    id: "por-que-existimos",
    heading: "Por que existimos",
    paragraphs: [
      "Hoje é fácil chegar rápido a algo que parece pronto. Qualquer ferramenta entrega um protótipo apresentável em um fim de semana. O difícil continua o mesmo de sempre: fechar a superfície de ataque, tratar o caso raro, manter o dado íntegro e escrever um código que a próxima pessoa consiga entender.",
      "Essa distância entre o protótipo e o software que aguenta produção é onde a gente trabalha. Não é a parte glamourosa. É a parte que decide se o produto está no ar daqui a dois anos.",
    ],
  },
  {
    id: "como-trabalhamos",
    heading: "Como trabalhamos",
    paragraphs: [
      "Escopo escrito antes de começar, dizendo o que entra e o que não entra. Ambiente de homologação no ar desde a primeira semana. Segurança e performance medidas antes da entrega, não prometidas. E o código é seu desde o primeiro commit, com a documentação junto: continuar conosco depois da entrega precisa ser escolha.",
    ],
  },
  {
    id: "onde-estamos",
    heading: "Onde estamos",
    paragraphs: ["Marília, São Paulo. Atendemos remoto, em todo o Brasil e fora dele."],
  },
] as const;

export const aboutCtaTitle = "Vamos conversar sobre o seu projeto";

export const aboutCta: CtaLink = {
  label: "Diagnosticar meu projeto",
  href: "/contato",
};
