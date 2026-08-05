import type {
  DeliverableItem,
  ProcessStep,
  ProjectCategory,
  ProjectCategoryMeta,
  ProjectType,
  SectionHeading,
} from "@/types";

/**
 * Pagina unica /projetos.
 *
 * **Unificacao de 05/08/2026, ordem literal do Fernando:** /solucoes e /projetos diziam a
 * mesma coisa em dois lugares. /solucoes foi descartada; /projetos ficou com a estrutura de
 * abas que era dela.
 *
 * O que estava repetido saiu de dentro de cada tipo e virou secao unica da pagina: o
 * **processo de desenvolvimento** (roadmap de cinco etapas) e **o que o cliente recebe**
 * sao identicos para site, landing page, app e dashboard, porque um mesmo cliente costuma
 * precisar de mais de um deles.
 *
 * Cada aba responde quatro perguntas: o que e, para que serve, quando ter, para que ter.
 *
 * Registro de copy: gancho curto de contraste no titulo, no gesto lido em `insany.com.br`
 * ("Quando crescer tambem exige simplificar"), com o corpo em segunda pessoa e sem jargao
 * de implementacao. O processo em cinco etapas e o mesmo metodo praticado na Auclan, mas a
 * redacao e propria: nenhuma frase daquele site foi reaproveitada.
 */

export const projectsHeading: SectionHeading = {
  eyebrow: "Projetos",
  title: "Projetos",
  subtitle:
    "Quatro tipos de projeto, um processo só por trás deles. Escolha abaixo o que se parece com o seu problema e veja o que é, para que serve, quando faz sentido ter e o que dá para fazer com ele.",
};

/** Cabecalho da secao de tipos de projeto na Home. */
export const homeTypesHeading: SectionHeading = {
  eyebrow: "O que fazemos",
  title: "Quatro tipos de projeto. Um processo por trás de todos.",
};

export const projectTabsLabel = "Tipos de projeto";

export const projectsCta = {
  title: "Entender o melhor caminho para o seu projeto",
  label: "Diagnosticar meu projeto",
  href: "/contato",
} as const;

export const projectDetailLabels = {
  whatItIs: "O que é",
  purpose: "Para que serve",
  signals: "Quando faz sentido ter",
  applications: "Para que ter",
  notIncluded: "O que não entra",
  disciplines: "Disciplinas",
} as const;

/**
 * Nota permanente da pagina, ordem literal do Fernando em 05/08/2026: site, landing page e
 * dashboard saem responsivos e instalaveis como PWA, e para boa parte dos casos substituem
 * a necessidade de um aplicativo nativo. Dizer isso antes de vender o app e honestidade
 * comercial, nao contra-argumento.
 */
export const projectsResponsiveNote = {
  title: "Responsivo e instalável, sem virar outro projeto",
  body: "Site, landing page e dashboard saem prontos para qualquer tela e instaláveis como PWA: ícone na tela inicial, abertura em tela cheia e funcionamento mesmo com a rede oscilando. Na prática isso cobre boa parte do que as empresas pedem quando pedem um app.",
} as const;

export const projectCategories: readonly ProjectCategoryMeta[] = [
  { slug: "sites", label: "Sites" },
  { slug: "landing-pages", label: "Landing pages" },
  { slug: "app-mobile", label: "App mobile" },
  { slug: "dashboards", label: "Dashboards" },
] as const;

export const projectCategoryLabel: Readonly<Record<ProjectCategory, string>> = {
  sites: "Sites",
  "landing-pages": "Landing pages",
  "app-mobile": "App mobile",
  dashboards: "Dashboards",
};

/** Capa por tipo: prototipos visuais de UI/UX fornecidos pelo Fernando em 31/07/2026. */
export const projectCoverImage: Readonly<Record<ProjectCategory, string>> = {
  sites: "/assets/img/img-site-example-1.jpeg",
  "landing-pages": "/assets/img/img-site-exemple-2.jpg",
  "app-mobile": "/assets/img/img-app-mobile-exemple.jpeg",
  dashboards: "/assets/img/img-dashboard-example.jpeg",
};

export const projectTypes: readonly ProjectType[] = [
  {
    slug: "sites",
    number: "001",
    title: "Sites",
    shortTitle: "Sites",
    disclosure: "own_product",
    authorizationOnFile: false,
    cover: projectCoverImage.sites,
    summary:
      "O endereço onde a empresa se explica sozinha, para quem chegou sem ninguém do lado.",
    disciplines: ["Estratégia de conteúdo", "UI/UX Design", "Web", "Front-end"],
    whatItIs: [
      "Um site é o que responde por você quando ninguém está na sala. É para lá que vai quem recebeu uma indicação, quem viu o nome num orçamento e quem procurou pelo problema que a sua empresa resolve.",
      "Ele não precisa contar tudo. Precisa deixar claro, em poucos segundos, o que a empresa faz, para quem faz e por que dá para confiar. Site que não faz isso não é vitrine, é custo fixo.",
    ],
    purpose:
      "Serve para transformar quem chegou por acaso em alguém que entende o que você vende e sabe qual é o próximo passo.",
    signals: [
      "A empresa mudou, ampliou a oferta ou passou a atender outro perfil, e a página continua contando a história antiga",
      "Quem chega precisa deduzir sozinho se aquilo serve para ele",
      "Trocar uma frase ou uma imagem depende de abrir chamado com o fornecedor",
      "A página demora a abrir no celular, que é de onde vem a maioria das visitas",
      "O site só é encontrado por quem já sabe o nome da empresa",
    ],
    applications: [
      "Site institucional",
      "One page",
      "Portal de conteúdo",
      "Site com área logada",
      "Versão em mais de um idioma",
    ],
    notIncluded: [
      "Redação do conteúdo original das páginas",
      "Produção de fotografia e vídeo",
      "Gestão de tráfego pago",
    ],
  },
  {
    slug: "landing-pages",
    number: "002",
    title: "Landing pages",
    shortTitle: "Landing pages",
    disclosure: "own_product",
    authorizationOnFile: false,
    cover: projectCoverImage["landing-pages"],
    summary: "Uma página com uma decisão só, feita para o clique não esfriar no caminho.",
    disciplines: ["Design de conversão", "UI/UX Design", "Web", "Front-end"],
    whatItIs: [
      "Uma landing page é onde o clique da campanha cai. Ela existe para uma decisão apenas: preencher, agendar, comprar ou falar com alguém.",
      "Por isso ela não apresenta a empresa inteira. Cada bloco que não empurra naquela direção sai da página, mesmo quando é bonito. O menu do topo sai junto, porque ele é uma porta de saída disfarçada de navegação.",
    ],
    purpose:
      "Serve para aproveitar o momento em que o interesse está no ponto mais alto, que é o segundo seguinte ao clique.",
    signals: [
      "Existe campanha rodando e o clique cai numa página que fala de tudo ao mesmo tempo",
      "A página demora a abrir e leva junto o dinheiro do anúncio",
      "O formulário pede dado que a equipe comercial nunca usa",
      "Nenhuma etapa é medida, então a campanha é discutida no chute",
      "O relatório mostra visita e não mostra venda",
    ],
    applications: [
      "Página de campanha",
      "Página de lançamento",
      "Captura de lead qualificado",
      "Página de evento ou inscrição",
      "Variações para teste",
    ],
    notIncluded: [
      "Gestão da mídia paga",
      "Criação da peça criativa do anúncio",
      "Redação da oferta comercial",
    ],
  },
  {
    slug: "app-mobile",
    number: "003",
    title: "App mobile",
    shortTitle: "App mobile",
    disclosure: "own_product",
    authorizationOnFile: false,
    cover: projectCoverImage["app-mobile"],
    summary:
      "Para quando o trabalho acontece de pé, em movimento e sem garantia de sinal.",
    disciplines: ["Pesquisa de uso", "UI/UX Design", "Mobile", "Front-end"],
    whatItIs: [
      "Um app mobile é o produto que fica no bolso de quem trabalha fora do escritório, ou na mão do seu cliente na hora exata em que ele precisa de você.",
      "A diferença dele para uma tela de computador não é o tamanho, é a condição de uso: de pé, em movimento, com uma mão só e às vezes sem rede. É isso que separa o app usado do app instalado e esquecido.",
      "Antes de contratar, vale saber: site, landing page e dashboard já saem instaláveis como PWA e cobrem boa parte do que se pede quando se pede um app. O app nativo entra quando a operação depende do aparelho de verdade, como câmera em uso contínuo, leitura de código em série, localização em segundo plano ou expediente inteiro sem conexão.",
    ],
    purpose:
      "Serve para a tarefa terminar no lugar onde ela acontece, sem passar pelo papel e sem ser digitada de novo à noite.",
    signals: [
      "A equipe anota no papel durante o dia e redigita tudo no sistema depois",
      "O preenchimento se perde quando a conexão cai no meio",
      "O que foi para o celular é a tela do computador espremida",
      "O formulário é longo demais para quem está de pé e com pressa",
      "O dado da operação só chega ao sistema no fim do expediente",
    ],
    applications: [
      "Aplicativo para equipe de campo",
      "Coleta de dado em operação",
      "App de relacionamento com cliente",
      "Extensão mobile de um sistema existente",
      "Uso offline com sincronização",
    ],
    notIncluded: [
      "Conta e taxas das lojas de aplicativo",
      "Campanha de aquisição de usuário",
      "Suporte a aparelho fora de suporte do fabricante",
    ],
  },
  {
    slug: "dashboards",
    number: "004",
    title: "Dashboards",
    shortTitle: "Dashboards",
    disclosure: "own_product",
    authorizationOnFile: false,
    cover: projectCoverImage.dashboards,
    summary: "A tela onde a reunião decide, em vez de gastar a hora conferindo número.",
    disciplines: ["Design de dado", "UI/UX Design", "Web", "Front-end"],
    whatItIs: [
      "Um dashboard é onde o time olha para decidir. Não é relatório, que registra o que passou, nem planilha, que serve para calcular.",
      "Painel bom não é o que mostra mais indicador. É o que faz a pessoa saber qual é o próximo passo e confiar no número que está vendo, sem abrir a planilha ao lado para conferir.",
    ],
    purpose:
      "Serve para encurtar a distância entre o dado que a empresa já coleta e a decisão que ninguém está conseguindo tomar.",
    signals: [
      "A reunião começa discutindo qual número está certo e termina sem decisão",
      "Ninguém sabe de onde vem cada métrica nem de quando ela é",
      "São dezenas de indicadores na tela e nenhuma ação sai dali",
      "O relatório que o time usa de verdade é montado à mão toda semana",
      "O que exige ação hoje aparece do mesmo tamanho do que é rotina",
    ],
    applications: [
      "Painel operacional",
      "Indicadores de time e de área",
      "Visão executiva consolidada",
      "Alerta do que sai do esperado",
      "Relatório exportável",
    ],
    notIncluded: [
      "Limpeza de base sem regra de negócio definida",
      "Licença de ferramenta de terceiro",
      "Definição das metas do negócio",
    ],
  },
] as const;

/**
 * O processo, em roadmap de cinco etapas.
 *
 * Vive fora de `projectTypes` porque e **o mesmo nos quatro**: repetir dentro de cada aba
 * era exatamente a duplicacao que o Fernando mandou eliminar em 05/08/2026.
 */
export const processHeading: SectionHeading = {
  eyebrow: "Como trabalhamos",
  title: "O caminho é o mesmo, o conteúdo de cada etapa é que muda",
  subtitle:
    "Site, landing page, app e dashboard passam pelas mesmas cinco etapas, na mesma ordem. Você consegue dizer, em qualquer semana, onde o projeto está.",
};

export const processSteps: readonly ProcessStep[] = [
  {
    number: "01",
    name: "Entender o problema",
    body: "Nenhuma tela antes da conversa. Primeiro é preciso saber o que a empresa vende, para quem vende e em que ponto exatamente o processo perde gente hoje.",
    outputs: [
      "Diagnóstico escrito do que já existe e do que trava",
      "A frase que a primeira tela precisa dizer",
      "O que fica de fora, combinado logo na partida",
    ],
  },
  {
    number: "02",
    name: "Desenhar o caminho",
    body: "O escopo vira mapa: quantas telas existem, o que cada uma resolve, em que ordem entram e o que não entra. Aprovado no papel, antes de custar código.",
    outputs: [
      "Mapa de telas e a jornada em ordem",
      "Tarefas organizadas por entrega",
      "Prazo com data, não com estimativa vaga",
    ],
  },
  {
    number: "03",
    name: "Construir junto",
    body: "A criação acontece em ciclos curtos, com o seu time dentro. Quem atende o cliente todo dia enxerga o que ninguém de fora enxerga, e essa informação precisa chegar cedo.",
    outputs: [
      "Telas revisadas em ciclo, antes de estarem fechadas",
      "Ajuste de rota registrado a cada ciclo",
      "Ambiente de homologação no ar para você acompanhar",
    ],
  },
  {
    number: "04",
    name: "Fechar o combinado",
    body: "A proposta é apresentada inteira, ajustada e registrada por escrito. Ajuste em design custa uma tarde. O mesmo ajuste depois de construído custa uma semana.",
    outputs: [
      "Apresentação do projeto completo, não peça por peça",
      "Aprovação registrada, que vira o combinado da construção",
      "Lista final do que será entregue",
    ],
  },
  {
    number: "05",
    name: "Colocar no ar",
    body: "Publicação com velocidade e acessibilidade medidas, não prometidas. Código, repositório e documentação passam para o seu nome no mesmo dia.",
    outputs: [
      "Publicação no seu domínio e no seu ambiente",
      "Números de desempenho entregues junto",
      "Documentação de operação e de como alterar",
    ],
  },
] as const;

/** O que o cliente recebe, tambem identico nos quatro tipos. */
export const deliverablesHeading: SectionHeading = {
  eyebrow: "O que você recebe",
  title: "O que fica com você quando o projeto acaba",
  subtitle:
    "Vale para os quatro tipos. Não é pacote premium nem item de proposta, é o mínimo com que a Aydara assina uma entrega.",
};

export const deliverableItems: readonly DeliverableItem[] = [
  {
    title: "Código e repositório no seu nome",
    body: "Seu desde o primeiro commit, não a partir da entrega. Continuar com a Aydara depois precisa ser escolha, nunca a única saída.",
  },
  {
    title: "Arquivos de design aprovados",
    body: "Mapa de telas e o design final do jeito que foram aprovados, para você reaproveitar com quem quiser.",
  },
  {
    title: "Documentação de operação",
    body: "Como publicar, como alterar conteúdo e o que fazer quando algo sai do lugar. Escrito para quem não estava na sala.",
  },
  {
    title: "Desempenho medido",
    body: "Velocidade e acessibilidade conferidas antes de publicar, com o número entregue ao lado do projeto.",
  },
  {
    title: "Segurança configurada",
    body: "Cabeçalhos fechados, validação de tudo que entra e limite de requisição no formulário. Configurado, não presumido.",
  },
  {
    title: "Ambiente de homologação",
    body: "No ar desde a primeira semana, para você ver o projeto andar em vez de esperar a data da entrega.",
  },
] as const;

export function getProjectTypeBySlug(slug: string): ProjectType | undefined {
  return projectTypes.find((type) => type.slug === slug);
}
