import type { SeoRoute } from "@/types";

/** Seção 7 de CONTEUDO-SITE.md, literal. */

export const seoRoutes: readonly SeoRoute[] = [
  {
    path: "/",
    title: "Aydara | Design & Tecnologia",
    description:
      "Sites, landing pages, apps mobile e dashboards. Design e engenharia na mesma entrega.",
  },
  {
    path: "/projetos",
    title: "Projetos | Aydara",
    description:
      "Sites, landing pages, apps mobile e dashboards: o que cada um é, quando faz sentido ter, como o projeto anda e o que fica com você na entrega.",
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
