import type { EngagementModel, SectionHeading } from "@/types";

/** Seção 1.7 de CONTEUDO-SITE.md. Ocupa o lugar da tabela de preços. */

export const engagementHeading: SectionHeading = {
  eyebrow: "Como trabalhamos",
  title: "Método claro, adaptado ao seu contexto",
  subtitle:
    "Menos fórmula, mais leitura de cenário. Não existe um único jeito de trabalhar. Existe o jeito certo para o seu contexto.",
};

export const engagementModels: readonly EngagementModel[] = [
  {
    slug: "escopo-fechado",
    name: "Escopo fechado",
    description:
      "Quando o escopo já está claro desde o início. Definimos entregáveis, prazos e critérios de validação na partida, para garantir previsibilidade.",
    exclusive: false,
  },
  {
    slug: "escopo-aberto",
    name: "Escopo aberto",
    description:
      "Quando existe uma necessidade clara, mas não todas as respostas. Exploramos, priorizamos e ajustamos o plano conforme o projeto ganha forma.",
    exclusive: false,
  },
  {
    slug: "extensao-de-time",
    name: "Extensão de time",
    description:
      "Um time de design e engenharia acoplado ao seu, do jeito que você precisar. Entramos em cena para acelerar, destravar e manter consistência nas entregas.",
    exclusive: true,
  },
] as const;

export const engagementExclusiveLabel = "formato exclusivo Aydara";

export const engagementCta = {
  label: "Descobrir o melhor formato",
  href: "/contato",
} as const;
