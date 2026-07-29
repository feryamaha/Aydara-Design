import type { FaqItem, SectionHeading } from "@/types";

/** Seção 1.9 de CONTEUDO-SITE.md. As catorze perguntas, respostas integrais. */

export const faqHeading: SectionHeading = {
  title: "FAQ.",
  subtitle:
    "Antes de contratar, entenda como funciona. As perguntas que mais ouvimos, com as respostas que damos de verdade.",
};

export const faqItems: readonly FaqItem[] = [
  {
    id: "faq-01",
    question: "Como vocês orçam um projeto?",
    answer:
      "Começa com uma conversa de diagnóstico, sem custo. A gente entende o contexto, o problema e o que precisa existir no final. Dessa conversa sai um escopo escrito, dizendo o que entra e o que não entra, e só então a proposta com prazo e valor fechados. Não damos número antes de entender o problema, porque número chutado só serve para frustrar os dois lados depois.",
  },
  {
    id: "faq-02",
    question: "Quanto tempo leva para construir o meu produto digital?",
    answer:
      "Depende da complexidade, mas a gente não enrola. Assim que entendemos o escopo, você recebe um prazo realista já na primeira conversa. Um hotsite de campanha e um portal com cinco perfis de acesso não moram na mesma escala, e a gente diz isso na cara em vez de prometer duas semanas para tudo.",
  },
  {
    id: "faq-03",
    question: "Quais produtos digitais vocês criam?",
    answer:
      "Sites institucionais, landing pages, one pages, hotsites de campanha, dashboards operacionais, portais autenticados com múltiplos perfis, sistemas de gestão sob medida, aplicações mobile e automações com IA integradas ao que você já tem. Se envolve interface e código rodando em produção, provavelmente é conosco.",
  },
  {
    id: "faq-04",
    question: "Como funciona o processo?",
    answer:
      "Quatro etapas. Diagnóstico, onde entendemos a operação antes de propor tela. Escopo, um documento com o que entra e o que não entra. Construção, com ambiente de homologação no ar desde a primeira semana, para você acompanhar em vez de esperar. E entrega, com código, documentação e passagem de conhecimento.",
  },
  {
    id: "faq-05",
    question: "O que eu preciso para começar?",
    answer:
      "Um problema e vontade de resolvê-lo. O resto é com a gente. Você conta o que está travando, a gente entende o contexto e devolve uma proposta direta, alinhada com o que o seu negócio precisa de fato.",
  },
  {
    id: "faq-06",
    question: "Depois do projeto, eu tenho acesso ao que foi criado?",
    answer:
      "Sim, e não é favor. O código é seu desde o primeiro commit. Você recebe o repositório, a documentação e o manual de operação. Continuar conosco depois da entrega precisa ser escolha, nunca dependência técnica.",
  },
  {
    id: "faq-07",
    question: "Vocês assinam NDA?",
    answer:
      "Assinamos. Boa parte do que fazemos é para clientes que não podem ter o nome divulgado, e nosso portfólio já é publicado de forma anonimizada por padrão. Sigilo aqui é rotina, não exceção.",
  },
  {
    id: "faq-08",
    question: "Vocês trabalham com qual tecnologia?",
    answer:
      "Nosso padrão é o ecossistema TypeScript moderno, com Next.js, tipagem estrita e validação em runtime. É onde temos mais profundidade e mais reuso, o que se converte em prazo menor para você. Mas a escolha responde ao problema. Se o seu sistema está em outra tecnologia, atendemos nela. Se o requisito pede aplicativo nativo, vamos de nativo.",
  },
  {
    id: "faq-09",
    question: "Vocês fazem aplicativo para App Store e Google Play?",
    answer:
      "Fazemos, e a abordagem é decidida pelo requisito, não pela nossa preferência. Uso ocasional resolve com web responsiva. Uso recorrente com atalho na tela inicial e funcionamento offline resolve com PWA. Loja de aplicativos e acesso a recurso do aparelho pedem cross-platform ou nativo. A gente explica o custo de cada caminho antes de você decidir.",
  },
  {
    id: "faq-10",
    question: "Vocês pegam sistema que outra pessoa construiu?",
    answer:
      "Essa é uma das nossas frentes. Começamos por um diagnóstico técnico: lemos o código, avaliamos a postura de segurança, mapeamos dependências vulneráveis e pontos de falha. Você recebe um relatório com os achados classificados por severidade e um plano de modernização por etapas. A partir daí você decide se executa conosco, com o seu time, ou com quem quiser.",
  },
  {
    id: "faq-11",
    question: "O que exatamente vocês fazem quando falam em automação com IA?",
    answer:
      "Coisas concretas. Agente que responde sobre a sua base de conhecimento citando a fonte. Extração de dados de contrato, nota e laudo que hoje alguém digita à mão. Automação de fluxo operacional com registro auditável de cada decisão. Integração de IA dentro do produto que você já tem. O princípio é simples: automatizamos primeiro o que é regra e usamos IA só onde regra não resolve. Automação boa usa menos IA, não mais.",
  },
  {
    id: "faq-12",
    question: "Quem paga o consumo de IA depois de entregue?",
    answer:
      "Você, direto no provedor, e a gente diz isso com clareza antes de começar. Entregamos com painel de custo e limite de uso configurados, para não existir surpresa na fatura. Não revendemos consumo nem embutimos margem escondida nisso.",
  },
  {
    id: "faq-13",
    question: "Vocês atendem projeto urgente?",
    answer:
      "Sim, quando faz sentido. Nosso processo prioriza qualidade e impacto, não velocidade a qualquer custo. Em caso de urgência, alinhamos claramente o que muda e o que fica de fora naquele prazo, e decidimos juntos. O que não fazemos é aceitar prazo impossível calado e entregar coisa quebrada.",
  },
  {
    id: "faq-14",
    question: "Como vocês lidam com dado sensível e LGPD?",
    answer:
      "Tratamos como requisito técnico, não como cláusula de contrato. Isso significa dado mínimo coletado, base legal declarada, retenção definida, segredo fora do repositório, autorização checada no servidor e trilha de auditoria onde a ação é irreversível. Em projeto de setor regulado isso não é diferencial, é o mínimo.",
  },
] as const;
