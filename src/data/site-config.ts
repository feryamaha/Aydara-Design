/** Seção 0 de CONTEUDO-SITE.md. Trocar um dado do estúdio é editar só este arquivo. */

export const siteConfig = {
  brand: "Aydara",
  descriptor: "Design & Tecnologia",
  domain: "aydara.design",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "contato.aydara@gmail.com",
  phone: "+55 14 99601-0696",
  whatsapp: "5514996010696",
  whatsappMessage: "Oi! Vim pelo site da Aydara e queria conversar sobre um projeto.",
  city: "Marília, SP",
  cityFull: "Marília, São Paulo",
  linkedin: "https://www.linkedin.com/in/feryamaha/",
  github: "https://github.com/feryamaha",
  positioning:
    "Protótipo qualquer ferramenta faz. Software que aguenta produção é engenharia.",
  responseTime: "Resposta em até um dia útil.",
  copyright: "© 2026 Aydara. Design & Tecnologia.",
} as const;

export type SiteConfig = typeof siteConfig;
