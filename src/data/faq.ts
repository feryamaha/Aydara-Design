import type { FaqItem, SectionHeading } from "@/types";

/**
 * As seis perguntas de `claude-design-nova-ui-aydara/Home.dc.html:344-351`, literais.
 * Substituicao de pontuacao da R-C1: item 6 (faq-05, travessao para virgula).
 */

export const faqHeading: SectionHeading = {
  eyebrow: "Perguntas frequentes",
  /** vira titulo display gigante na coluna da esquerda */
  title: "FAQ.",
};

/** Paragrafo curto sob o titulo display, no padrao de duas colunas. */
export const faqIntro =
  "Antes de contratar, entenda como funciona. Aqui estão as perguntas que mais ouvimos, com as respostas que damos de verdade.";

export const faqItems: readonly FaqItem[] = [
  {
    id: "faq-01",
    question: "Como vocês orçam um projeto?",
    answer:
      "Começa com uma conversa de diagnóstico, sem custo. A gente entende o contexto e o que precisa existir no final. Sai um escopo escrito, e só então a proposta com prazo e valor fechados.",
  },
  {
    id: "faq-02",
    question: "Quanto tempo leva pra construir meu produto?",
    answer:
      "Depende da complexidade, mas você recebe um prazo realista já na primeira conversa. Uma landing page de campanha e um portal com cinco perfis não moram na mesma escala.",
  },
  {
    id: "faq-03",
    question: "Depois do projeto, eu tenho acesso ao que foi criado?",
    answer:
      "Sim, e não é favor. O código é seu desde o primeiro commit. Você recebe repositório, documentação e manual de operação.",
  },
  {
    id: "faq-04",
    question: "Vocês assinam NDA?",
    answer:
      "Assinamos. Boa parte do que fazemos é pra clientes que não podem ter o nome divulgado, e nosso portfólio já é publicado de forma anonimizada por padrão.",
  },
  {
    id: "faq-05",
    question: "Vocês pegam sistema que outra pessoa construiu?",
    answer:
      "Sim, começamos por um diagnóstico técnico: código, postura de segurança, dependências vulneráveis. Você recebe um relatório com achados por severidade e um plano de modernização por etapas.",
  },
  {
    id: "faq-06",
    question: "O que exatamente é a automação com IA de vocês?",
    answer:
      "Coisas concretas: agente que responde sobre sua base citando a fonte, extração de dado de documento, automação de fluxo com registro auditável. Automatizamos primeiro o que é regra, IA só onde regra não resolve.",
  },
] as const;
