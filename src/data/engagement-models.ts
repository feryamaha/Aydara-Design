import type { EngagementModel, SectionHeading } from "@/types";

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

export const engagementExclusiveLabel = "Exclusivo Aydara";
