import type { AboutPrinciple, AboutSection, CtaLink, SectionHeading } from "@/types";

/**
 * /sobre reescrita em 05/08/2026, ordem literal do Fernando.
 *
 * O problema apontado: a copy anterior era intima demais, escrita em primeira pessoa do
 * singular ("minhas filhas"), e falava do Fernando quando deveria falar da Aydara. A pagina
 * passou a voz impessoal, de estudio.
 *
 * A forma veio de `auclandesign.com/sobre`, lido em 05/08/2026, que abre com uma frase de
 * apresentacao, segue com missao, o que fazemos e fecha com um bloco de valores nomeados.
 * **Nenhuma frase daquele site foi reaproveitada**: o que se tomou de la e a estrutura.
 *
 * A historia do nome continua na pagina, porque ela e o que humaniza a marca, mas contada
 * como origem da empresa e nao como confidencia. Ela aparece **uma unica vez em todo o
 * site** (perfil do repo, secao Identidade).
 */

export const aboutEyebrow = "Sobre";
export const aboutTitle = "Aydara";
export const aboutDescriptor = "Design & Tecnologia";

/** Abertura da pagina, no lugar da antiga entrada direta nos blocos. */
export const aboutIntro = {
  lead: "Aydara é um estúdio de design e tecnologia em Marília, São Paulo.",
  body: [
    "Trabalha com empresas que já passaram da fase de testar uma ideia e agora precisam de algo que aguente ser usado todo dia, por gente de verdade, sem depender de quem construiu.",
  ],
} as const;

export const aboutSections: readonly AboutSection[] = [
  {
    id: "a-origem",
    heading: "A origem",
    paragraphs: [
      "Aydara não existia como palavra antes deste estúdio. Ela foi formada a partir de três nomes da mesma casa: Anthonella, Yasmim e Dandara, a Akita Inu que dorme embaixo da mesa enquanto o código é escrito.",
      "Um nome de família carrega uma exigência que um nome inventado em reunião não carrega: o que sai daqui é assinado por quem responde por ele. Mas a história fica na origem, não na fachada. O que o cliente contrata é trabalho, não a biografia de quem faz.",
    ],
  },
  {
    id: "o-que-fazemos",
    heading: "O que fazemos",
    paragraphs: [
      "Sites, landing pages, apps mobile e dashboards. Quatro tipos de projeto com o mesmo processo por trás, porque uma mesma empresa costuma precisar de mais de um deles ao longo do ano.",
      "Design e engenharia saem na mesma entrega, e não em duas etapas com fornecedores diferentes. Separar as duas coisas é o que produz interface bonita que não sustenta produção, e sistema sólido que ninguém consegue usar.",
    ],
  },
  {
    id: "por-que-existimos",
    heading: "Por que o estúdio existe",
    paragraphs: [
      "Chegar a algo que parece pronto ficou barato. Qualquer ferramenta monta um protótipo apresentável em um fim de semana, e isso é bom: encurtou a distância entre a ideia e a primeira versão.",
      "O que não encurtou foi o resto. Fechar a superfície de ataque, tratar o caso raro, manter o dado íntegro e escrever um código que a próxima pessoa entenda continua custando o que sempre custou. É nessa distância, entre o que impressiona na apresentação e o que continua no ar dois anos depois, que a Aydara trabalha.",
    ],
  },
  {
    id: "como-trabalhamos",
    heading: "Como o trabalho acontece",
    paragraphs: [
      "Escopo escrito antes de começar, dizendo o que entra e o que não entra. Ambiente de homologação no ar desde a primeira semana, para o cliente ver o projeto andar em vez de esperar a data da entrega. Velocidade, acessibilidade e segurança medidas antes de publicar, com o número entregue junto. E o código no nome do cliente desde o primeiro commit, com a documentação ao lado.",
    ],
  },
  {
    id: "onde-estamos",
    heading: "Onde estamos",
    paragraphs: [
      "Marília, São Paulo. O atendimento é remoto, em todo o Brasil e fora dele.",
    ],
  },
] as const;

export const aboutPrinciplesHeading: SectionHeading = {
  eyebrow: "Princípios",
  title: "No que a Aydara não abre mão",
  subtitle:
    "Cinco compromissos que valem em todo projeto, independente do tamanho dele ou de quem está do outro lado.",
};

export const aboutPrinciples: readonly AboutPrinciple[] = [
  {
    number: "01",
    title: "Escopo escrito antes da primeira tela",
    body: "O que entra e o que não entra ficam no papel antes de qualquer desenho. Surpresa no meio do projeto quase sempre é combinado que ninguém escreveu.",
  },
  {
    number: "02",
    title: "Prova acima de adjetivo",
    body: "Rápido, seguro e acessível são medidas, não elogios. Cada uma chega na entrega com o número ao lado.",
  },
  {
    number: "03",
    title: "O cliente não fica refém",
    body: "Código, repositório e documentação são dele desde o começo. Continuar com a Aydara depois precisa ser escolha, nunca a única saída.",
  },
  {
    number: "04",
    title: "Sigilo por padrão",
    body: "Nenhum nome, logotipo ou tela de cliente é publicado sem autorização escrita arquivada. Na dúvida, não se publica.",
  },
  {
    number: "05",
    title: "Dizer quando não vale a pena",
    body: "Quando um site responsivo resolve, ninguém aqui vende um app. Perder um projeto custa menos do que entregar o projeto errado.",
  },
] as const;

export const aboutCtaTitle = "Vamos conversar sobre o seu projeto";

export const aboutCta: CtaLink = {
  label: "Diagnosticar meu projeto",
  href: "/contato",
};
