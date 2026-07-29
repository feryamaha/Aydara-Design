import type { CtaLink, NavItem } from "@/types";

/** Seção 8 e seção 1.11 de CONTEUDO-SITE.md. A rota /precos não existe. */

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

export const footerSolutions: readonly NavItem[] = [
  { label: "Sites e hotsites de vendas", href: "/solucoes/sites" },
  { label: "Sistemas, dashboards e portais", href: "/solucoes/sistemas" },
  {
    label: "Rebrand e modernização de software",
    href: "/solucoes/modernizacao",
  },
  {
    label: "Automações inteligentes e integrações de IA",
    href: "/solucoes/automacoes",
  },
] as const;

export const legalNav: readonly NavItem[] = [
  { label: "Política de privacidade", href: "/legal/privacidade" },
  { label: "Termos de uso", href: "/legal/termos" },
] as const;
