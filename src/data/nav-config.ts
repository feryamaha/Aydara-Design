import type { CtaLink, NavItem } from "@/types";

/**
 * Navegacao medida em `claude-design-nova-ui-aydara/Header.dc.html` e `Footer.dc.html`.
 * A rota /precos nao existe (AGENTS.md invariante 7).
 */

export const mainNav: readonly NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Soluções", href: "/solucoes" },
  { label: "Projetos", href: "/projetos" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
] as const;

export const headerCta: CtaLink = {
  label: "Diagnosticar meu projeto",
  href: "/contato",
};

/** Rotulos curtos do rodape, literais do prototipo. */
export const footerSolutions: readonly NavItem[] = [
  { label: "Sites e landing pages", href: "/solucoes/sites" },
  { label: "Sistemas, dashboards e portais", href: "/solucoes/sistemas" },
  { label: "Rebrand e modernização", href: "/solucoes/modernizacao" },
  { label: "Automações e IA", href: "/solucoes/automacoes" },
] as const;

export const legalNav: readonly NavItem[] = [
  { label: "Política de privacidade", href: "/legal/privacidade" },
  { label: "Termos de uso", href: "/legal/termos" },
] as const;

export const footerNavHeading = "Navegação";
export const footerSolutionsHeading = "Soluções";
export const footerContactHeading = "Contato";
