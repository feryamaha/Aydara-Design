import type { MethodItem, SectionHeading } from "@/types";

/**
 * Copy literal de `claude-design-nova-ui-aydara/Home.dc.html:161-163,334-341`.
 * Substituicao de pontuacao da R-C1: item 1 (subtitulo, travessao para virgula).
 */

export const methodHeading: SectionHeading = {
  eyebrow: "O que vai junto, sempre",
  title: "O que separa protótipo de produto",
  subtitle:
    "Não é uma lista de extras. É o que está incluso em toda entrega, sem isso, o software não sobrevive ao primeiro mês em produção.",
};

export const methodItems: readonly MethodItem[] = [
  {
    number: "01",
    title: "Validação estrita nas fronteiras",
    body: "Todo dado que entra é validado em runtime antes de tocar a regra de negócio.",
  },
  {
    number: "02",
    title: "Segurança configurada, não presumida",
    body: "CSP com nonce, HSTS, proteção contra SSRF e travessia de caminho, limitação de requisição.",
  },
  {
    number: "03",
    title: "Autorização verificada no servidor",
    body: "Esconder o botão não é controle de acesso. A permissão é checada onde o usuário não alcança.",
  },
  {
    number: "04",
    title: "Arquitetura em camadas",
    body: "UI, hooks, serviços e tipos com contratos explícitos. Código organizado pra segunda pessoa.",
  },
  {
    number: "05",
    title: "Dependências fixadas e atualizadas",
    body: "Versão travada, atualização acompanhada, vulnerabilidade conhecida corrigida antes da entrega.",
  },
  {
    number: "06",
    title: "Documentação de operação junto",
    body: "Você recebe o sistema e o manual de como operá-lo. Ficar com a gente depois é escolha.",
  },
] as const;
