import type { NamedItem } from "@/types";

/** Seção 4 de CONTEUDO-SITE.md, literal. A história do nome aparece só aqui. */

export const aboutContent = {
  title: "Aydara",
  subtitle: "Design & Tecnologia",
  cta: { label: "Diagnosticar meu projeto", href: "/contato" },
} as const;

export const aboutBlocks: readonly NamedItem[] = [
  {
    title: "O nome",
    body: "Aydara é uma palavra que não existia. Ela vem de Anthonella e Yasmim, minhas filhas, e de Dandara, a Akita Inu que dorme embaixo da mesa enquanto o código é escrito. É um nome de família, e ele fica onde nome de família deve ficar: na origem, não na fachada.",
  },
  {
    title: "O que fazemos",
    body: "Construímos sites, sistemas, portais e automações com IA. Também entramos em software que já existe para modernizar sem parar a operação. Design e engenharia na mesma entrega, porque separar as duas coisas é o que produz interface bonita que não sustenta produção, e sistema sólido que ninguém consegue usar.",
  },
  {
    title: "Por que existimos",
    body: "Hoje é fácil chegar rápido a algo que parece pronto. Qualquer ferramenta entrega um protótipo apresentável em um fim de semana. O difícil continua sendo o mesmo de sempre: fechar a superfície de ataque, tratar o caso raro, manter o dado íntegro e escrever um código que a próxima pessoa consiga entender.\n\nEssa distância entre o protótipo e o software que aguenta produção é onde a gente trabalha. Não é a parte glamourosa. É a parte que decide se o produto está no ar daqui a dois anos.",
  },
  {
    title: "Como trabalhamos",
    body: "Escopo escrito antes de começar, dizendo o que entra e o que não entra. Ambiente de homologação no ar desde a primeira semana, para você acompanhar em vez de esperar. Segurança e performance medidas antes da entrega, não prometidas. E o código é seu desde o primeiro commit, com a documentação junto, porque continuar conosco depois da entrega precisa ser escolha.",
  },
  {
    title: "Onde estamos",
    body: "Marília, São Paulo. Atendemos remoto, em todo o Brasil e fora dele.",
  },
] as const;
