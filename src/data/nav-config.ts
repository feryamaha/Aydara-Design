import type { CtaLink, NavItem } from "@/types";

/**
 * Navegacao medida em `claude-design-nova-ui-aydara/Header.dc.html` e `Footer.dc.html`.
 * A rota /precos nao existe (AGENTS.md invariante 7).
 *
 * "Solucoes" saiu do menu em 05/08/2026, por ordem literal do Fernando: a rota foi
 * unificada em /projetos, que passou a ser a pagina unica dos tipos de projeto. Os itens do
 * rodape apontam para a aba correspondente pelo hash.
 */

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

/** Rotulos curtos do rodape: cada um abre /projetos ja na aba do tipo. */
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
