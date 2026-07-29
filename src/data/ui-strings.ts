/** Seção 8 de CONTEUDO-SITE.md, literal. */

export const uiStrings = {
  skipToContent: "Pular para o conteúdo principal",
  openMenu: "Abrir menu",
  closeMenu: "Fechar menu",
  back: "Voltar para projetos",
  loading: "Carregando",
  notFound: {
    title: "Esta página não existe",
    body: "O link pode estar quebrado ou a página pode ter mudado de lugar. Volte para o início ou fale com a gente.",
    primary: { label: "Voltar para o início", href: "/" },
    secondary: { label: "Falar com a gente", href: "/contato" },
  },
  serverError: {
    title: "Alguma coisa quebrou do nosso lado",
    body: "Já estamos sabendo. Tenta de novo em instantes.",
    retry: "Tentar de novo",
  },
  mainLandmark: "conteudo",
} as const;
