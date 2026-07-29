import type { NumberedCard, SectionHeading } from "@/types";

/** Seções 1.5 e 1.6 de CONTEUDO-SITE.md, literais. */

export const whyHeading: SectionHeading = {
  eyebrow: "Por que nos escolher",
  title: "Quando a Aydara faz sentido",
  subtitle:
    "Criar, evoluir ou destravar um produto digital. Quando isso vira um problema, a gente faz sentido. Simples assim.",
};

export const whyCardsLabel = "Na prática";

export const whyCards: readonly NumberedCard[] = [
  {
    index: "01",
    kicker: "Tempo",
    title: "Seu time é bom, mas está sem tempo",
    body: "Faz sentido quando falta espaço na agenda para evoluir o produto com consistência, e o que era prioridade vira dívida.",
  },
  {
    index: "02",
    kicker: "Risco",
    title: "O que está no ar não aguenta o próximo passo",
    body: "Faz sentido quando o sistema cresceu sem arquitetura, cada mudança virou risco e ninguém quer ser o próximo a mexer.",
  },
  {
    index: "03",
    kicker: "Entrega",
    title: "Você precisa de design e engenharia na mesma entrega",
    body: "Faz sentido quando o problema não se resolve só com tela bonita nem só com código, e você não quer administrar dois fornecedores.",
  },
] as const;

export const problemContent = {
  title: "Seu projeto travou?",
  body: "Protótipo bonito que não sustenta produção. Operação inteira dentro de uma planilha compartilhada. Sistema que ninguém quer tocar. Uma tentativa anterior com IA genérica que não conhecia o seu negócio e foi abandonada em duas semanas.",
  subtitle: "É aqui que a Aydara entra",
  differentials: [
    "Design como diferencial competitivo, não como maquiagem",
    "Tecnologia com performance medida, não prometida",
    "Autonomia total sobre os entregáveis, o código é seu desde o primeiro commit",
    "Uso de IA onde realmente faz sentido, e regra onde regra resolve melhor",
  ],
} as const;
