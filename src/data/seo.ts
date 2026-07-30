import type { SeoRoute } from "@/types";

/** Seção 7 de CONTEUDO-SITE.md, literal. */

export const seoRoutes: readonly SeoRoute[] = [
  {
    path: "/",
    title: "Aydara | Design & Tecnologia",
    description:
      "Sites, sistemas, modernização de software e automações com IA. Design e engenharia na mesma entrega.",
  },
  {
    path: "/solucoes",
    title: "Soluções | Aydara",
    description:
      "Quatro frentes de trabalho: sites e landing pages, sistemas e portais, modernização de software, automações com IA.",
  },
  {
    path: "/solucoes/sites",
    title: "Sites e landing pages | Aydara",
    description:
      "Sites institucionais, landing pages de alta conversão e páginas de campanha, com performance medida na entrega.",
  },
  {
    path: "/solucoes/sistemas",
    title: "Sistemas, dashboards e portais | Aydara",
    description:
      "Portais autenticados multi-perfil, dashboards operacionais e sistemas de gestão sob medida.",
  },
  {
    path: "/solucoes/modernizacao",
    title: "Rebrand e modernização de software | Aydara",
    description:
      "Diagnóstico técnico, refatoração, redesenho de UX e UI e migração de stack, sem parar a operação.",
  },
  {
    path: "/solucoes/automacoes",
    title: "Automações e integrações de IA | Aydara",
    description:
      "Agentes sobre a sua base, extração de dados de documentos e automação de fluxo, com revisão humana.",
  },
  {
    path: "/projetos",
    title: "Projetos | Aydara",
    description:
      "Portais autenticados, landing pages de conversão e produtos próprios. Contextos diferentes, o mesmo padrão.",
  },
  {
    path: "/sobre",
    title: "Sobre | Aydara",
    description:
      "Estúdio de design e tecnologia em Marília, SP. Construímos software que aguenta produção.",
  },
  {
    path: "/contato",
    title: "Contato | Aydara",
    description:
      "Conta o que está travando e a gente destrava junto. Resposta em até um dia útil, sem compromisso e sem apresentação comercial.",
  },
  {
    path: "/legal/privacidade",
    title: "Política de privacidade | Aydara",
    description:
      "Que dado coletamos, para que usamos, por quanto tempo guardamos e quais são os seus direitos.",
  },
  {
    path: "/legal/termos",
    title: "Termos de uso | Aydara",
    description:
      "Finalidade do site, propriedade intelectual, uso do formulário, disponibilidade e foro.",
  },
] as const;

export function getSeoByPath(path: string): SeoRoute | undefined {
  return seoRoutes.find((route) => route.path === path);
}
