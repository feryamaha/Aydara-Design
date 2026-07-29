import type { NamedItem, SectionHeading } from "@/types";

/** Seções 1.8 e 1.10 de CONTEUDO-SITE.md, literais. */

export const methodHeading: SectionHeading = {
  eyebrow: "O que vai junto, sempre",
  title: "O que separa um protótipo de um produto",
  subtitle:
    "Não é uma lista de extras. É o que está incluso em toda entrega, porque sem isso o software não sobrevive ao primeiro mês em produção.",
};

export const methodItems: readonly NamedItem[] = [
  {
    title: "Validação estrita nas fronteiras",
    body: "Todo dado que entra é validado em runtime antes de tocar a regra de negócio.",
  },
  {
    title: "Segurança configurada, não presumida",
    body: "Política de conteúdo com nonce, HSTS, proteção contra SSRF e travessia de caminho, limitação de requisição nas rotas expostas.",
  },
  {
    title: "Autorização verificada no servidor",
    body: "Esconder o botão não é controle de acesso. A permissão é checada onde o usuário não alcança.",
  },
  {
    title: "Arquitetura em camadas",
    body: "UI, hooks, serviços e tipos com contratos explícitos. O código é organizado para a segunda pessoa, não para a primeira.",
  },
  {
    title: "Dependências fixadas e atualizadas",
    body: "Versão travada, atualização acompanhada, vulnerabilidade conhecida corrigida antes da entrega.",
  },
  {
    title: "Documentação de operação junto com o código",
    body: "Você recebe o sistema e o manual de como operá-lo. Ficar conosco depois da entrega é escolha, não dependência.",
  },
] as const;

export const finalCtaContent = {
  eyebrow: "Vamos conversar",
  title: "Não precisa ter tudo pronto",
  body: "Conta o que está travando e a gente destrava junto.",
  blocks: [
    {
      title: "Próximos passos claros",
      body: "Depois da conversa você sai com um caminho definido, não com uma proposta genérica de gaveta.",
    },
    {
      title: "Resposta rápida",
      body: "A resposta chega em até um dia útil. A escuta e a construção a gente faz com calma.",
    },
  ],
  cta: { label: "Diagnosticar meu projeto", href: "/contato" },
} as const;
