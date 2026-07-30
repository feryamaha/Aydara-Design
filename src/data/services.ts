import type { SectionHeading, Service, ServiceFront } from "@/types";

/**
 * As quatro frentes, imutaveis sem ordem literal do Fernando (AGENTS.md invariante 5).
 *
 * Copy literal de `claude-design-nova-ui-aydara/`:
 *   - `intro` da Home: `Home.dc.html:300-303`
 *   - `introShort` e detalhe: `Solucoes.dc.html:107-136`
 * As unicas alteracoes sao as substituicoes de pontuacao da R-C1 da SPEC_002:
 * itens 2, 3 e 4 (travessao para virgula nas frentes 002, 003 e 004).
 * `notIncluded` vem do conteudo anterior do repositorio, porque a propria copy do
 * prototipo (`Solucoes.dc.html:22`) promete "o que entra, o que nao entra e os sinais".
 */

export const servicesHeading: SectionHeading = {
  eyebrow: "O que fazemos",
  title: "Quatro frentes. Uma engenharia por trás de todas.",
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
    title: "Sites e landing pages",
    shortTitle: "Sites",
    intro:
      "Quando o site não comunica ou não converte, a gente reconstrói a experiência inteira em cima de um objetivo: fazer a pessoa entender, confiar e avançar. Carregamento e conversão medidos na entrega, não prometidos.",
    homeTags: ["Institucionais", "Landing pages", "One pages", "Páginas de campanha"],
    applications: [
      "Institucionais",
      "Landing pages de alta conversão",
      "One pages",
      "Landing pages de lançamento",
      "Páginas de campanha",
    ],
    detail: {
      included: [
        "Código-fonte e repositório seus desde o primeiro commit",
        "Deploy configurado e ambiente de homologação",
        "Formulário que valida de verdade e avisa a sua equipe a cada envio",
        "Mapa de eventos de conversão rastreados",
        "Preparado para ser encontrado nas buscas",
        "Velocidade e acessibilidade medidas antes da entrega",
      ],
      notIncluded: [
        "Redação do conteúdo original das páginas",
        "Produção de fotografia e vídeo",
        "Gestão de tráfego pago",
        "Criação de peça criativa de campanha",
      ],
      signals: [
        "Você tem campanha rodando e o tráfego cai numa página genérica",
        "O site atual não rastreia nenhuma conversão",
        "O carregamento lento está encarecendo seu custo por lead",
        "O site não diz, em cinco segundos, o que a empresa faz",
      ],
      extraBlocks: [],
    },
  },
  {
    slug: "sistemas",
    number: "002",
    title: "Sistemas, dashboards e portais",
    shortTitle: "Sistemas",
    intro:
      "Quando a operação roda em planilha, e-mail ou num sistema que ninguém entende mais, construímos a plataforma que sustenta o processo, com acesso por perfil, dado íntegro e arquitetura que o seu time consegue evoluir depois.",
    homeTags: ["Dashboards", "Portais multi-perfil", "Sistemas de gestão", "Apps mobile"],
    applications: [
      "Dashboards operacionais",
      "Portais autenticados multi-perfil",
      "Sistemas de gestão sob medida",
      "Plataformas internas",
      "Aplicações mobile",
    ],
    detail: {
      included: [
        "Estrutura organizada para a próxima pessoa conseguir evoluir",
        "Cada perfil enxerga só o que lhe compete, checado onde o usuário não alcança",
        "Design System reaproveitado entre as telas e os perfis",
        "Segurança configurada, e não presumida",
        "Documentação de como o sistema foi montado",
        "Runbook de operação",
      ],
      notIncluded: [
        "Migração de dado legado sem base documentada",
        "Sustentação de infraestrutura de terceiro",
        "Treinamento presencial de equipe",
      ],
      signals: [
        "A operação inteira mora numa planilha compartilhada",
        "Controle de acesso é combinação verbal entre pessoas",
        "Tipos diferentes de usuário disputam a mesma tela",
        "O fornecedor anterior sumiu e ninguém mexe no sistema",
      ],
      extraBlocks: [],
    },
  },
  {
    slug: "modernizacao",
    number: "003",
    title: "Rebrand e modernização de software",
    shortTitle: "Modernização",
    intro:
      "Quando ninguém quer mexer no sistema com medo de quebrar, entramos para entender o que existe, mostrar o risco real e modernizar por etapas, sem parar a operação e sem reescrever tudo por reflexo.",
    homeTags: [
      "Diagnóstico técnico",
      "Refatoração",
      "Redesenho de UX/UI",
      "Modernização de base tecnológica",
    ],
    applications: [
      "Diagnóstico técnico",
      "Refatoração e reestruturação",
      "Redesenho de UX e UI",
      "Design System",
      "Modernização de base tecnológica",
    ],
    detail: {
      included: [
        "Leitura do código e da arquitetura",
        "Avaliação de postura de segurança",
        "Levantamento do que está desatualizado e expõe risco",
        "Relatório com achados por severidade",
        "Execução por etapas, cada uma verificada antes da seguinte",
        "Plano de reversão por etapa",
      ],
      notIncluded: [
        "Reescrita completa sem diagnóstico prévio",
        "Manutenção de tecnologia fora de suporte do fabricante",
        "Garantia sobre código de terceiro não revisado",
      ],
      signals: [
        "Ninguém quer mexer no sistema com medo de quebrar",
        "O tempo de entrega de qualquer mudança cresce a cada trimestre",
        "As dependências não são atualizadas há anos",
        "Uma auditoria apontou problema e ninguém sabe por onde começar",
      ],
      extraBlocks: [],
    },
  },
  {
    slug: "automacoes",
    number: "004",
    title: "Automações inteligentes e integrações de IA",
    shortTitle: "Automações",
    intro:
      "Quando seu time gasta hora qualificada repetindo tarefa, automatizamos o que é regra e aplicamos IA só onde regra não resolve, sempre sobre os seus dados, com fonte citada e revisão humana antes do irreversível.",
    homeTags: [
      "Agentes sobre sua base",
      "Extração de documentos",
      "Automação de fluxo",
      "Busca semântica",
    ],
    applications: [
      "Agentes sobre sua base de conhecimento",
      "Extração de dados de documentos",
      "Automação de fluxo operacional",
      "Busca semântica",
      "Integração de IA em produto existente",
    ],
    detail: {
      included: [
        "Mapeamento do fluxo atual antes de automatizar",
        "Resposta baseada na sua informação, sempre com a fonte à vista",
        "Alguém do seu time aprova antes de qualquer passo sem volta",
        "Registro de cada decisão automática, para auditar depois",
        "Painel de uso, custo e qualidade",
      ],
      notIncluded: [
        "Promessa de acerto sem revisão humana",
        "Treinamento de modelo próprio de fundação",
        "Automação de processo que ainda não existe documentado",
      ],
      signals: [
        "Seu time responde a mesma pergunta várias vezes por dia",
        "Alguém digita à mão dado que já está num documento",
        "O processo tem mais etapas de conferência que de execução",
        "Você já tentou uma ferramenta genérica que não conhecia seu negócio",
      ],
      extraBlocks: [],
    },
  },
] as const;

/**
 * Paragrafo curto do indice de /solucoes, mais direto que o `intro` da Home.
 * Fonte: `Solucoes.dc.html:110,117,124,131`.
 */
export const solutionIndexIntro: Readonly<Record<ServiceFront, string>> = {
  sites:
    "Quando o site não comunica ou não converte, reconstruímos a experiência inteira em cima de um objetivo: entender, confiar, avançar.",
  sistemas:
    "Quando a operação roda em planilha ou num sistema que ninguém entende mais, construímos a plataforma que sustenta o processo.",
  modernizacao:
    "Quando ninguém quer mexer no sistema com medo de quebrar, entramos para entender o risco real e modernizar por etapas.",
  automacoes:
    "Quando seu time repete a mesma tarefa, automatizamos o que é regra e aplicamos IA só onde regra não resolve.",
};

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
