import type { FaqItem, SectionHeading } from "@/types";

/**
 * FAQ refeito em 05/08/2026, ordem literal do Fernando.
 *
 * Saíram as duas perguntas de serviço que a Aydara não presta: modernização de sistema de
 * terceiro (faq-05 antiga) e automação com IA (faq-06 antiga). Entraram as perguntas que um
 * cliente de fato faz antes de contratar site, landing page, app ou dashboard, incluindo a
 * mais cara delas, se ele precisa mesmo de um app.
 */

export const faqHeading: SectionHeading = {
  eyebrow: "Perguntas frequentes",
  /** vira titulo display gigante na coluna da esquerda */
  title: "FAQ.",
};

/** Paragrafo curto sob o titulo display, no padrao de duas colunas. */
export const faqIntro =
  "As perguntas que aparecem em toda primeira conversa, com as respostas que são dadas de verdade, e não as que soam melhor numa proposta.";

export const faqItems: readonly FaqItem[] = [
  {
    id: "faq-01",
    question: "Preciso mesmo de um app, ou um site resolve?",
    answer:
      "Na maioria das vezes o site resolve. Site, landing page e dashboard saem responsivos e instaláveis como PWA: ícone na tela inicial, abertura em tela cheia e funcionamento com a rede oscilando. O app nativo entra quando a operação depende do aparelho, como câmera em uso contínuo, leitura de código em série, localização em segundo plano ou um expediente inteiro sem conexão. Se o seu caso não é esse, isso é dito na primeira conversa, e não depois de fechado.",
  },
  {
    id: "faq-02",
    question: "Qual a diferença entre um site e uma landing page?",
    answer:
      "O site apresenta a empresa e serve a vários públicos, com várias portas de entrada. A landing page existe para uma decisão só, recebe o clique de uma campanha e não tem menu nem saída lateral. Quem tem campanha rodando quase sempre precisa das duas, e elas não competem entre si.",
  },
  {
    id: "faq-03",
    question: "Vocês montam o dashboard em cima do sistema que já tenho?",
    answer:
      "Sim, desde que exista um jeito de ler o dado, seja API, banco ou exportação regular. O trabalho começa listando as decisões que o painel precisa apoiar. Indicador que não responde a nenhuma delas fica de fora, por mais fácil que fosse de calcular.",
  },
  {
    id: "faq-04",
    question: "Como vocês orçam um projeto?",
    answer:
      "Começa com uma conversa de diagnóstico, sem custo. Dela sai um escopo escrito dizendo o que entra e o que não entra, e só então a proposta com prazo e valor fechados. Nenhum orçamento sai antes do escopo, porque orçamento sem escopo é chute com número.",
  },
  {
    id: "faq-05",
    question: "Quanto tempo leva para construir meu projeto?",
    answer:
      "Você recebe um prazo com data já na primeira conversa, não uma estimativa vaga. A escala varia bastante: uma landing page de campanha e um painel que consolida quatro fontes de dado não moram no mesmo calendário.",
  },
  {
    id: "faq-06",
    question: "Quem escreve os textos e faz as fotos?",
    answer:
      "A redação do conteúdo e a produção de fotografia e vídeo não entram no escopo. O que entra é a estrutura: o que cada página precisa dizer, em que ordem e com que peso. Se você não tiver o material, isso é combinado na partida, e não descoberto no meio.",
  },
  {
    id: "faq-07",
    question: "Depois do projeto, eu tenho acesso ao que foi criado?",
    answer:
      "Sim, e não é favor. O código e o repositório são seus desde o primeiro commit, não a partir da entrega. Você recebe também os arquivos de design aprovados e a documentação de operação.",
  },
  {
    id: "faq-08",
    question: "E depois que entra no ar, quem cuida?",
    answer:
      "Você escolhe. A entrega inclui a documentação de como publicar, como alterar conteúdo e o que fazer quando algo sai do lugar, escrita para quem não estava na sala. Se preferir que a Aydara continue cuidando, isso é combinado à parte. Continuar precisa ser escolha, nunca a única saída.",
  },
  {
    id: "faq-09",
    question: "Vocês assinam NDA?",
    answer:
      "Assinamos. Parte do que é feito aqui é para clientes que não podem ter o nome divulgado, e por isso nada é publicado com marca de cliente sem autorização escrita arquivada.",
  },
] as const;
