import type { ProblemContent } from "@/types";

/**
 * Copy literal de `claude-design-nova-ui-aydara/Home.dc.html:120-121,320-325`.
 * Substituicao de pontuacao da R-C1: item 5 (terceiro diferencial, travessao para
 * dois-pontos).
 */

export const problemContent: ProblemContent = {
  title: "Seu projeto travou?",
  body: "Protótipo bonito que não sustenta produção. Operação inteira numa planilha. Sistema que ninguém quer tocar. Uma tentativa com IA genérica, abandonada em duas semanas. É aqui que a gente entra.",
  differentials: [
    "Design como diferencial competitivo, não como maquiagem",
    "Tecnologia com performance medida, não prometida",
    "Autonomia total sobre os entregáveis: o código é seu desde o primeiro commit",
    "IA onde realmente faz sentido, e regra onde regra resolve melhor",
  ],
};
