import type { EngagementModel, SectionHeading } from "@/types";

/**
 * Os tres modelos de contratacao, que ocupam o lugar da tabela de precos
 * (AGENTS.md invariantes 6 e 7). Copy literal de
 * `claude-design-nova-ui-aydara/Home.dc.html:327-331`.
 */

export const engagementHeading: SectionHeading = {
  eyebrow: "Como trabalhamos",
  title: "Método claro, adaptado ao seu contexto",
  subtitle:
    "Não existe um único jeito de trabalhar. Existe o jeito certo pro seu contexto.",
};

export const engagementModels: readonly EngagementModel[] = [
  {
    slug: "escopo-fechado",
    name: "Escopo fechado",
    description:
      "Quando o escopo já está claro desde o início. Entregáveis, prazos e critérios de validação definidos na partida, pra garantir previsibilidade.",
    exclusive: false,
  },
  {
    slug: "escopo-aberto",
    name: "Escopo aberto",
    description:
      "Quando existe uma necessidade clara, mas nem todas as respostas. A gente explora, prioriza e ajusta o plano conforme o projeto ganha forma.",
    exclusive: false,
  },
  {
    slug: "extensao-de-time",
    name: "Extensão de time",
    description:
      "Um time de design e engenharia acoplado ao seu, do jeito que você precisar. Entramos pra acelerar, destravar e manter consistência nas entregas.",
    exclusive: true,
  },
] as const;

/** Selo em `accent2` do cartao de Extensao de time. */
export const engagementExclusiveLabel = "Exclusivo Aydara";
