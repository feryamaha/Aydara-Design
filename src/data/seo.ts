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
    title: "Sites | Aydara",
    description:
      "Sites institucionais, one pages e portais de conteúdo, com velocidade e acessibilidade medidas na entrega.",
  },
  {
    path: "/solucoes/landing-pages",
    title: "Landing pages | Aydara",
    description:
      "Landing pages de alta conversão, com página de ação única, formulário enxuto e conversão rastreada.",
  },
  {
    path: "/solucoes/sistemas",
    title: "Sistemas | Aydara",
    description:
      "Portais autenticados multi-perfil e sistemas de gestão sob medida, com acesso controlado e trilha de auditoria.",
  },
  {
    path: "/solucoes/dashboards",
    title: "Dashboards | Aydara",
    description:
      "Painéis operacionais que apoiam decisão, com origem declarada em cada indicador e alerta com caminho de ação.",
  },
  {
    path: "/solucoes/app-mobile",
    title: "App mobile | Aydara",
    description:
      "Aplicativos projetados para a mão, a pressa e a rede instável, com trabalho offline e sincronização.",
  },
  {
    path: "/solucoes/ia",
    title: "Integração com IA | Aydara",
    description:
      "IA sobre a sua informação, com fonte à vista, recusa explícita quando não sabe e aprovação humana no irreversível.",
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
