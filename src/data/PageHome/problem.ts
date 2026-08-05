import type { ProblemContent } from "@/types";

/**
 * Copy de `claude-design-nova-ui-aydara/Home.dc.html:120-121,320-325`, com o corpo e o
 * quarto diferencial refeitos em 05/08/2026.
 *
 * Motivo: os dois anunciavam servico que a Aydara nao presta mais. "Operacao inteira numa
 * planilha" e "sistema que ninguem quer tocar" vendiam Sistemas, e "IA onde realmente faz
 * sentido" vendia Integracao com IA. As duas frentes sairam do catalogo por ordem literal
 * do Fernando, entao a home passou a nomear os sintomas dos quatro tipos que ficaram.
 */

export const problemContent: ProblemContent = {
  title: "Seu projeto travou?",
  body: "Site que não explica o que a empresa faz. Campanha que traz gente e página que perde a venda. Equipe em campo redigitando à noite o que já anotou de dia. Reunião que discute qual número está certo em vez de decidir. É aqui que a Aydara entra.",
  differentials: [
    "Design como diferencial competitivo, não como maquiagem",
    "Tecnologia com performance medida, não prometida",
    "Autonomia total sobre os entregáveis: o código é seu desde o primeiro commit",
    "Escopo escrito na partida, dizendo o que entra e o que não entra",
  ],
};
