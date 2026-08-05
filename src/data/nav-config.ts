import type { CtaLink, NavItem } from "@/types";

export const mainNav: readonly NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Projetos", href: "/projetos" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
] as const;

export const headerCta: CtaLink = {
  label: "Diagnosticar meu projeto",
  href: "/contato",
};

export const footerSolutions: readonly NavItem[] = [
  { label: "Sites", href: "/projetos#sites" },
  { label: "Landing pages", href: "/projetos#landing-pages" },
  { label: "App mobile", href: "/projetos#app-mobile" },
  { label: "Dashboards", href: "/projetos#dashboards" },
] as const;

export const legalNav: readonly NavItem[] = [
  { label: "Política de privacidade", href: "/legal/privacidade" },
  { label: "Termos de uso", href: "/legal/termos" },
] as const;

export const footerNavHeading = "Navegação";
export const footerSolutionsHeading = "Projetos";
export const footerContactHeading = "Contato";
