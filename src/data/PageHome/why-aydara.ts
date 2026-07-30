import type { PracticeCard, SectionHeading } from "@/types";

/** Copy literal de `claude-design-nova-ui-aydara/Home.dc.html:98-100,313-317`. */

export const whyHeading: SectionHeading = {
  eyebrow: "Por que nos escolher",
  title: "Quando a Aydara faz sentido",
  subtitle:
    "Criar, evoluir ou destravar um produto digital. Quando isso vira problema, a gente entra.",
};

export const whyCards: readonly PracticeCard[] = [
  {
    id: "tempo",
    tag: "Na prática · Tempo",
    title: "Seu time é bom, mas está sem tempo",
    body: "Faz sentido quando falta espaço na agenda pra evoluir o produto com consistência, e o que era prioridade virou dívida.",
  },
  {
    id: "risco",
    tag: "Na prática · Risco",
    title: "O que está no ar não aguenta o próximo passo",
    body: "Faz sentido quando o sistema cresceu sem arquitetura, cada mudança virou risco e ninguém quer ser o próximo a mexer.",
  },
  {
    id: "entrega",
    tag: "Na prática · Entrega",
    title: "Você precisa de design e engenharia na mesma entrega",
    body: "Faz sentido quando o problema não se resolve só com tela bonita nem só com código, e você não quer administrar dois fornecedores.",
  },
] as const;
