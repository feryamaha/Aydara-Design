import type { SectionHeading, Service, ServiceFront } from "@/types";

/**
 * Seções 1.4 (blocos 001 a 004) e 2.1 a 2.4 de CONTEUDO-SITE.md, literais.
 * Os blocos exclusivos de cada frente vivem em `detail.extraBlocks`, como dado.
 * Nenhuma condicional por slug na UI. SPEC_001 R32.
 */

export const servicesHeading: SectionHeading = {
  eyebrow: "O que fazemos",
  title: "Serviços.",
  counter: "(4)",
};

export const servicesCta = {
  label: "Entender o melhor caminho para o meu projeto",
  href: "/contato",
} as const;

export const services: readonly Service[] = [
  {
    slug: "sites",
    number: "001",
    title: "Sites e hotsites de vendas",
    shortTitle: "Sites e hotsites de vendas",
    intro:
      "Quando o seu site não comunica bem ou não gera resultado, construímos experiências que ajudam a pessoa a entender, confiar e avançar na decisão. Estrutura, conteúdo e tecnologia conectados ao objetivo do negócio, com o carregamento e a conversão medidos na entrega.",
    applications: [
      "Sites institucionais",
      "Landing pages de alta conversão",
      "One pages",
      "Hotsites de lançamento",
      "Páginas de campanha",
      "Séries de campanha",
    ],
    detail: {
      included: [
        "Código-fonte e repositório seus desde o primeiro commit",
        "Deploy configurado e ambiente de homologação",
        "Formulário com validação em runtime e e-mail transacional",
        "Mapa de eventos de conversão rastreados",
        "SEO técnico: metadados, sitemap, dados estruturados",
        "Acessibilidade em nível AA",
        "Lighthouse acima de 90 nas quatro categorias, verificado na entrega",
        "Documentação de operação",
        "Garantia de correção no período contratado",
      ],
      notIncluded: [
        "Redação do conteúdo original das páginas",
        "Produção de fotografia e vídeo",
        "Gestão de tráfego pago",
        "Criação de peça criativa de campanha",
      ],
      signals: [
        "Você tem campanha rodando e o tráfego cai numa página institucional genérica",
        "O site atual não rastreia nenhuma conversão",
        "O carregamento lento está encarecendo o seu custo por lead",
        "Tem lançamento marcado e não existe estrutura de captura",
        "O site não diz, em cinco segundos, o que a empresa faz",
      ],
      extraBlocks: [],
    },
  },
  {
    slug: "sistemas",
    number: "002",
    title: "Sistemas, dashboards e portais",
    shortTitle: "Sistemas, dashboards e portais",
    intro:
      "Quando a operação roda em planilha, em e-mail ou em um sistema que ninguém entende mais, construímos a plataforma que sustenta o processo. Acessos separados por perfil, dado íntegro, e uma arquitetura que o seu time consegue evoluir depois que a gente sair.",
    applications: [
      "Dashboards operacionais",
      "Portais autenticados multi-perfil",
      "Sistemas de gestão sob medida",
      "Plataformas internas",
      "Aplicações mobile",
      "Integrações entre sistemas",
    ],
    detail: {
      included: [
        "Arquitetura em camadas com contratos explícitos",
        "Matriz de permissão por perfil, verificada no servidor",
        "Design System tipado, reaproveitado entre os perfis",
        "Trilha de segurança: CSP, HSTS, limitação de requisição, validação estrita",
        "Ambiente de homologação desde a primeira semana",
        "Testes onde o risco está",
        "Diagrama de arquitetura e modelo de dados",
        "Runbook de operação",
        "Garantia estendida",
      ],
      notIncluded: [
        "Migração de dado legado, orçada à parte",
        "Integração com sistema de terceiro sem documentação de API",
        "Sustentação mensal, contratada separadamente",
      ],
      signals: [
        "A operação inteira mora numa planilha compartilhada",
        "Controle de acesso é combinação verbal entre as pessoas",
        "O relatório mensal é montado à mão toda vez",
        "Tipos diferentes de usuário disputam a mesma tela",
        "A equipe em campo não tem ferramenta e manda tudo por mensagem",
        "O fornecedor anterior sumiu e ninguém consegue mexer no sistema",
      ],
      extraBlocks: [
        {
          kind: "table",
          title: "Sobre aplicação mobile",
          body: "A abordagem é decidida pelo requisito, e explicamos o custo de cada caminho:",
          rows: [
            {
              term: "Web responsiva",
              description: "uso ocasional, sem recurso de aparelho",
            },
            {
              term: "PWA instalável",
              description: "uso recorrente, atalho na tela, offline básico, notificação",
            },
            {
              term: "Cross-platform",
              description: "loja de aplicativos, recurso nativo, base de código única",
            },
            {
              term: "Nativo",
              description: "desempenho crítico ou integração profunda com o sistema",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "modernizacao",
    number: "003",
    title: "Rebrand e modernização de software",
    shortTitle: "Rebrand e modernização de software",
    intro:
      "Quando o software já existe e ninguém quer mexer nele com medo de quebrar, entramos para entender o que está lá, mostrar o risco real e modernizar por etapas. Sem parar a operação e sem reescrever tudo do zero por reflexo.",
    applications: [
      "Diagnóstico técnico",
      "Refatoração e reestruturação",
      "Redesenho de UX e UI",
      "Design System",
      "Migração de stack",
      "Atualização de dependências e correção de vulnerabilidades",
    ],
    detail: {
      included: [
        "Execução por etapas independentes, cada uma verificada antes da seguinte",
        "Evidência antes e depois em cada etapa",
        "Nenhuma interrupção de serviço",
        "Documentação atualizada junto",
        "Plano de reversão por etapa",
      ],
      notIncluded: [
        "Reescrita total do sistema, que é outro trabalho e outro contrato",
        "Criação de identidade de marca corporativa",
      ],
      signals: [
        "Ninguém quer mexer no sistema com medo de quebrar",
        "O tempo de entrega de qualquer mudança cresce a cada trimestre",
        "As dependências não são atualizadas há anos",
        "Você não consegue contratar quem conheça a tecnologia",
        "A interface é motivo recorrente de reclamação",
        "Uma auditoria apontou problema e ninguém sabe por onde começar",
      ],
      extraBlocks: [
        {
          kind: "list",
          title: "Começa sempre pelo diagnóstico",
          body: "Antes de tocar em qualquer linha, lemos o que existe. O diagnóstico é um trabalho fechado e independente: você pode contratar só ele, receber o relatório e decidir depois com quem executa.",
          items: [
            "Leitura do código e da arquitetura",
            "Avaliação de postura de segurança",
            "Mapeamento de dependências desatualizadas e vulneráveis",
            "Análise de pontos de falha e de custo de manutenção",
            "Relatório com achados classificados por severidade",
            "Evidência reproduzível de cada achado",
            "Plano de modernização priorizado por risco e esforço",
          ],
        },
      ],
    },
  },
  {
    slug: "automacoes",
    number: "004",
    title: "Automações inteligentes e integrações de IA",
    shortTitle: "Automações inteligentes e integrações de IA",
    intro:
      "Quando o seu time gasta hora qualificada repetindo a mesma tarefa, automatizamos o que é regra e aplicamos IA só onde regra não resolve. Sempre sobre os seus dados, com a fonte citada na resposta e com revisão humana antes de qualquer ação irreversível.",
    applications: [
      "Agentes sobre a sua base de conhecimento",
      "Extração de dados de documentos",
      "Automação de fluxo operacional",
      "Busca semântica",
      "Integração de IA em produto existente",
    ],
    detail: {
      included: [
        "Mapeamento do fluxo atual antes de automatizar qualquer coisa",
        "Resposta fundamentada na sua base, com a fonte citada",
        "Camada de guarda contra resposta fora de escopo",
        "Ponto de revisão humana antes de toda ação irreversível",
        "Registro auditável de cada decisão automática",
        "Painel de uso, custo e qualidade",
        "Medição de precisão sobre amostra real revisada por pessoa",
      ],
      notIncluded: [
        "Treinamento de modelo próprio",
        "O consumo de API do provedor, que fica por sua conta e é declarado antes",
      ],
      signals: [
        "Seu time responde a mesma pergunta várias vezes por dia",
        "Existe base de conhecimento que ninguém consulta porque demora",
        "Alguém digita à mão dado que já está num documento",
        "O processo tem mais etapas de conferência do que de execução",
        "Você já tentou uma ferramenta genérica e ela não conhecia o seu negócio",
      ],
      extraBlocks: [
        {
          kind: "statement",
          title: "Nosso princípio",
          body: "Automatizamos primeiro o que é regra e usamos IA só onde regra não resolve. Automação boa usa menos IA, não mais. É mais barata de rodar, mais fácil de auditar e erra menos.",
        },
      ],
    },
  },
] as const;

export const serviceSlugs: readonly ServiceFront[] = services.map((s) => s.slug);

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export const solutionsIndexHeading: SectionHeading = {
  eyebrow: "O que fazemos",
  title: "Soluções.",
  subtitle:
    "Quatro frentes de trabalho. Cada uma resolve um tipo de travamento diferente.",
  counter: "(4)",
};
