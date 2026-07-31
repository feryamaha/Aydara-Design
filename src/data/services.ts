import type { SectionHeading, Service, ServiceFront } from "@/types";

/**
 * As **seis frentes de servico** da Aydara. Ordem literal do Fernando em 30/07/2026:
 * Sites, Landing pages, Sistemas, Dashboards, App mobile e Integracao com IA.
 *
 * Substitui as quatro frentes anteriores e emenda a invariante 5 do `AGENTS.md`.
 * "Automacoes" saiu do catalogo: o que a Aydara presta e **integracao com IA**, que nao e
 * a mesma coisa.
 *
 * Os slugs sao os mesmos de `ProjectCategory`, de proposito: cada frente de servico tem o
 * case correspondente em /projetos, e o par se mantem sozinho.
 *
 * Copy no tom de `auclandesign.com/oque-fazemos`: problema e resultado do cliente, sem
 * citar linguagem, framework ou setor.
 */

export const servicesHeading: SectionHeading = {
  eyebrow: "O que fazemos",
  title: "Seis frentes. Uma engenharia por trás de todas.",
};

export const solutionsPageHeading: SectionHeading = {
  eyebrow: "O que fazemos",
  title: "Soluções",
  subtitle:
    "Criamos e evoluímos produtos digitais que conectam o seu cliente ao objetivo do seu negócio. Escolha abaixo onde o seu projeto trava hoje: cada frente mostra o que entra, o que não entra e os sinais de que é hora de agir.",
};

export const solutionDetailLabels = {
  applications: "Aplicações",
  included: "O que está incluso",
  notIncluded: "O que não entra",
  signals: "Sinais de que você precisa disso",
  back: "Voltar para soluções",
} as const;

export const solutionsCta = {
  title: "Entender o melhor caminho para o seu projeto",
  label: "Diagnosticar meu projeto",
  href: "/contato",
} as const;

export const services: readonly Service[] = [
  {
    slug: "sites",
    number: "001",
    title: "Sites",
    shortTitle: "Sites",
    intro:
      "Quando o site não comunica ou não converte, a gente reconstrói a experiência inteira em cima de um objetivo: fazer a pessoa entender, confiar e avançar. Carregamento e conversão medidos na entrega, não prometidos.",
    homeTags: ["Institucionais", "One pages", "Portais de conteúdo", "Multi-idioma"],
    applications: [
      "Sites institucionais",
      "One pages",
      "Portais de conteúdo",
      "Sites com área logada",
      "Versão multi-idioma",
    ],
    detail: {
      included: [
        "Código-fonte e repositório seus desde o primeiro commit",
        "Deploy configurado e ambiente de homologação",
        "Formulário que valida de verdade e avisa a sua equipe a cada envio",
        "Preparado para ser encontrado nas buscas",
        "Velocidade e acessibilidade medidas antes da entrega",
      ],
      notIncluded: [
        "Redação do conteúdo original das páginas",
        "Produção de fotografia e vídeo",
        "Gestão de tráfego pago",
      ],
      signals: [
        "O site não diz, em cinco segundos, o que a empresa faz",
        "A empresa mudou e a página continua contando a história antiga",
        "Cada atualização depende de chamar o fornecedor",
        "O site não aparece para quem procura a solução que você vende",
      ],
      extraBlocks: [],
    },
  },
  {
    slug: "landing-pages",
    number: "002",
    title: "Landing pages",
    shortTitle: "Landing pages",
    intro:
      "Uma landing page tem um trabalho só: transformar interesse em ação antes que ele esfrie. Tudo que não serve a essa decisão sai da página, inclusive o que é bonito.",
    homeTags: ["Campanha", "Lançamento", "Captura de lead", "Teste A/B"],
    applications: [
      "Landing pages de alta conversão",
      "Páginas de campanha",
      "Páginas de lançamento",
      "Captura de lead qualificado",
      "Variações para teste",
    ],
    detail: {
      included: [
        "Página de ação única, sem saída lateral",
        "Formulário enxuto, só com o que a equipe comercial usa",
        "Eventos de conversão mapeados antes de publicar",
        "Estrutura pronta para trocar título e oferta sem refazer a página",
        "Peso da página controlado a cada entrega",
      ],
      notIncluded: [
        "Gestão da mídia paga",
        "Criação da peça criativa do anúncio",
        "Redação da oferta comercial",
      ],
      signals: [
        "Você tem campanha rodando e o tráfego cai numa página genérica",
        "A página atual não rastreia nenhuma conversão",
        "O carregamento lento está encarecendo seu custo por lead",
        "Ninguém sabe em que etapa a pessoa desiste",
      ],
      extraBlocks: [],
    },
  },
  {
    slug: "sistemas",
    number: "003",
    title: "Sistemas",
    shortTitle: "Sistemas",
    intro:
      "Quando a operação roda em planilha, e-mail ou num sistema que ninguém entende mais, construímos a plataforma que sustenta o processo, com acesso por perfil, dado íntegro e estrutura que o seu time consegue evoluir depois.",
    homeTags: ["Portais multi-perfil", "Gestão sob medida", "Área logada", "Integrações"],
    applications: [
      "Portais autenticados multi-perfil",
      "Sistemas de gestão sob medida",
      "Plataformas internas",
      "Áreas logadas de cliente",
      "Integração entre sistemas existentes",
    ],
    detail: {
      included: [
        "Estrutura organizada para a próxima pessoa conseguir evoluir",
        "Cada perfil enxerga só o que lhe compete, checado onde o usuário não alcança",
        "Trilha de auditoria consultável",
        "Segurança configurada, e não presumida",
        "Runbook das rotinas críticas",
      ],
      notIncluded: [
        "Migração de dado legado sem base documentada",
        "Sustentação de infraestrutura de terceiro",
        "Treinamento presencial de equipe",
      ],
      signals: [
        "A operação inteira mora numa planilha compartilhada",
        "Controle de acesso é combinação verbal entre pessoas",
        "O fornecedor anterior sumiu e ninguém mexe no sistema",
        "Quando alguém sai da empresa, o processo sai junto",
      ],
      extraBlocks: [],
    },
  },
  {
    slug: "dashboards",
    number: "004",
    title: "Dashboards",
    shortTitle: "Dashboards",
    intro:
      "Painel bom não é o que exibe mais número, é o que faz a pessoa saber o que fazer em seguida. Partimos da decisão que o painel precisa apoiar e só então escolhemos o gráfico.",
    homeTags: ["Operacional", "Indicadores", "Alertas", "Visão executiva"],
    applications: [
      "Painéis operacionais",
      "Indicadores de time e de área",
      "Visão executiva consolidada",
      "Alertas do que sai do esperado",
      "Relatório exportável",
    ],
    detail: {
      included: [
        "Lista escrita das decisões que o painel apoia",
        "Origem e horário de atualização ao lado de cada indicador",
        "Comparação com o período anterior e com o esperado",
        "Alerta com caminho de ação, não só cor vermelha",
        "Desempenho mantido com a base crescendo",
      ],
      notIncluded: [
        "Limpeza de base sem regra de negócio definida",
        "Licença de ferramenta de terceiro",
        "Definição das metas do negócio",
      ],
      signals: [
        "A reunião discute qual número está certo, em vez de decidir",
        "Ninguém sabe de onde vem cada métrica",
        "O painel tem dezenas de indicadores e nenhuma ação sai dele",
        "O relatório é montado à mão toda semana",
      ],
      extraBlocks: [],
    },
  },
  {
    slug: "app-mobile",
    number: "005",
    title: "App mobile",
    shortTitle: "App mobile",
    intro:
      "No celular a pessoa está em pé, com uma mão, com pressa e às vezes sem sinal. Projetar para essa condição, e não para a mesa do escritório, é o que separa o app usado do app instalado e esquecido.",
    homeTags: ["Equipe de campo", "Uso offline", "App de cliente", "Coleta em campo"],
    applications: [
      "Aplicativo para equipe de campo",
      "App de relacionamento com cliente",
      "Coleta de dado em operação",
      "Extensão mobile de um sistema existente",
      "Uso offline com sincronização",
    ],
    detail: {
      included: [
        "Ação principal no alcance do polegar",
        "Preenchimento preservado quando a conexão cai",
        "Entrada por câmera e leitura de código no lugar do teclado",
        "Base única de regra com o restante do produto",
        "Atualização sem quebrar quem está na versão anterior",
      ],
      notIncluded: [
        "Conta e taxas das lojas de aplicativo",
        "Campanha de aquisição de usuário",
        "Suporte a aparelho fora de suporte do fabricante",
      ],
      signals: [
        "A equipe de campo refaz o preenchimento quando o sinal cai",
        "O app é o site espremido numa tela menor",
        "O formulário é longo demais para quem está em pé",
        "O dado só chega ao sistema no fim do dia, digitado de novo",
      ],
      extraBlocks: [],
    },
  },
  {
    slug: "ia",
    number: "006",
    title: "Integração com IA",
    shortTitle: "Integração com IA",
    intro:
      "IA útil não é a que responde bonito, é a que responde sobre a sua informação, mostra de onde tirou e para antes do passo sem volta. Integramos com esse contrato, não com promessa de mágica.",
    homeTags: [
      "Busca na sua base",
      "Leitura de documento",
      "Apoio ao atendimento",
      "Revisão humana",
    ],
    applications: [
      "Busca e resposta sobre a sua base de conhecimento",
      "Leitura e extração de dado de documento",
      "Apoio ao atendimento com fonte citada",
      "Classificação e triagem de entrada",
      "IA acoplada a um produto que já existe",
    ],
    detail: {
      included: [
        "Resposta amarrada à fonte na sua base",
        "Recusa explícita quando a base não sustenta a resposta",
        "Aprovação humana antes de qualquer ação irreversível",
        "Registro auditável de cada decisão automática",
        "Painel de uso, custo e qualidade desde o primeiro dia",
      ],
      notIncluded: [
        "Promessa de acerto sem revisão humana",
        "Treinamento de modelo próprio de fundação",
        "Uso de dado de cliente para treinar modelo de terceiro",
      ],
      signals: [
        "Seu time responde a mesma pergunta várias vezes por dia",
        "Alguém digita à mão dado que já está num documento",
        "Você testou uma ferramenta genérica que não conhecia seu negócio",
        "Ninguém consegue conferir de onde veio a resposta",
      ],
      extraBlocks: [],
    },
  },
] as const;

/** Paragrafo curto do indice de /solucoes, mais direto que o `intro`. */
export const solutionIndexIntro: Readonly<Record<ServiceFront, string>> = {
  sites:
    "Quando o site não comunica ou não converte, reconstruímos a experiência inteira em cima de um objetivo: entender, confiar, avançar.",
  "landing-pages":
    "Quando a campanha traz gente e a página perde a venda, construímos uma página de ação única, rápida e medida.",
  sistemas:
    "Quando a operação roda em planilha ou num sistema que ninguém entende mais, construímos a plataforma que sustenta o processo.",
  dashboards:
    "Quando a reunião discute qual número está certo em vez de decidir, construímos o painel que apoia a decisão.",
  "app-mobile":
    "Quando o trabalho acontece na rua e o app não acompanha, projetamos para a mão, a pressa e a rede instável.",
  ia: "Quando a ferramenta genérica não conhece o seu negócio, integramos IA sobre a sua informação, com fonte à vista.",
};

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
