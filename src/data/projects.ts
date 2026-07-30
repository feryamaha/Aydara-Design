import type {
  Project,
  ProjectCategory,
  ProjectCategoryMeta,
  SectionHeading,
} from "@/types";

/**
 * Portfolio, **agnostico de setor, de stack e de linguagem**.
 *
 * Ordem literal do Fernando em 30/07/2026: a versao anterior classificava cada projeto
 * pelo setor do cliente ("Saude suplementar odontologica", "Telemetria de frota") e
 * listava a tecnologia item a item ("Next.js", "Drizzle ORM", "HMAC-SHA256"). Isso
 * prendia a Aydara a um nicho e a uma stack, quando quem escolhe a tecnologia e o
 * cliente. Site e site, dashboard e dashboard.
 *
 * O tom da copy segue `auclandesign.com/oque-fazemos`: fala do problema que o cliente
 * tinha e do resultado que passou a ter, na segunda pessoa, sem jargao de implementacao.
 *
 * Os `slug` sao os mesmos de antes: sao URL viva e trocar quebraria link publicado.
 *
 * Nenhum item tem `authorizationOnFile: true`, logo a trava de sigilo
 * (`src/lib/project-disclosure.ts`, AGENTS.md invariante 12) descarta marca de cliente em
 * todos. Nenhum `clientName` e nenhum `clientLogo` e declarado aqui.
 */

export const projectsHeading: SectionHeading = {
  eyebrow: "Projetos · 2024 a 2026",
  title: "Projetos",
  subtitle:
    "Ajudamos empresas de portes e mercados diferentes a destravar o que estava parado. Aqui está uma parte do que já entregamos, publicada de forma anonimizada por padrão.",
};

export const projectDetailLabels = {
  challenge: "O problema",
  solution: "O que fizemos",
  delivery: "O que foi entregue",
  capabilities: "Competências aplicadas",
  back: "Voltar para projetos",
} as const;

/** Filtro da listagem. `todos` e o estado inicial, como o "All" da referencia. */
export const projectCategories: readonly ProjectCategoryMeta[] = [
  { slug: "sites", label: "Sites" },
  { slug: "landing-pages", label: "Landing pages" },
  { slug: "dashboards", label: "Dashboards" },
  { slug: "sistemas", label: "Sistemas" },
  { slug: "software", label: "Software" },
  { slug: "automacoes", label: "Automações" },
  { slug: "ia", label: "Aplicações com IA" },
] as const;

export const projectCategoryLabel: Readonly<Record<ProjectCategory, string>> = {
  sites: "Sites",
  "landing-pages": "Landing pages",
  dashboards: "Dashboards",
  sistemas: "Sistemas",
  software: "Software",
  automacoes: "Automações",
  ia: "Aplicações com IA",
};

export const projectFilterAllLabel = "Todos";

export const projects: readonly Project[] = [
  {
    slug: "portal-multiservico-saude-suplementar",
    title: "Portal com cinco perfis de acesso na mesma plataforma",
    disclosure: "anonymized",
    authorizationOnFile: false,
    category: "sistemas",
    year: 2025,
    front: "sistemas",
    deliveryType: "Portal autenticado",
    challenge:
      "Cinco tipos de usuário com necessidades incompatíveis dividiam o mesmo sistema antigo. Cada ajuste feito para um deles arriscava quebrar os outros quatro, e ninguém queria ser o próximo a mexer.",
    solution:
      "Separamos o que era comum do que era específico de cada perfil, e definimos contratos claros entre as camadas. Cada perfil ganhou a sua jornada sem que uma mudança respingasse nas demais, e a permissão passou a ser verificada no servidor.",
    delivery: [
      "Cinco jornadas de acesso, cada uma com suas regras",
      "Área administrativa com edição de conteúdo",
      "Busca com geolocalização",
      "Design System reaproveitado entre os perfis",
      "Testes cobrindo cada perfil",
    ],
    capabilities: [
      "Arquitetura de informação",
      "Design de interface",
      "Design System",
      "Controle de acesso",
      "Testes automatizados",
    ],
  },
  {
    slug: "portal-multiservico-segundo-cliente",
    title: "A mesma arquitetura provada em um segundo cliente",
    disclosure: "anonymized",
    authorizationOnFile: false,
    category: "sistemas",
    year: 2025,
    front: "sistemas",
    deliveryType: "Portal autenticado",
    challenge:
      "Repetir para outra empresa um portal do mesmo porte, sem recomeçar do zero e sem transformar o produto anterior num molde rígido que não servisse a ninguém.",
    solution:
      "Reaproveitamos a estrutura e o Design System, e trocamos apenas a camada de regra de negócio. O que era específico do primeiro cliente ficou isolado atrás de um contrato, então nada vazou de um projeto para o outro.",
    delivery: [
      "Portal completo com as regras próprias do cliente",
      "Design System reaproveitado",
      "Testes por perfil de acesso",
      "Prova de que a arquitetura aguenta reuso real",
    ],
    capabilities: [
      "Reuso de arquitetura",
      "Design System",
      "Regra de negócio",
      "Testes automatizados",
    ],
  },
  {
    slug: "landing-page-contratacao-planos",
    title: "Página de contratação que carrega antes de o interesse esfriar",
    disclosure: "anonymized",
    authorizationOnFile: false,
    category: "landing-pages",
    year: 2025,
    front: "sites",
    deliveryType: "Landing page de vendas",
    challenge:
      "A empresa investia em tráfego e perdia a venda no carregamento. A página precisava abrir instantaneamente e, ao mesmo tempo, trabalhar com informação que mudava o tempo todo.",
    solution:
      "Decidimos campo a campo o que podia ser preparado antes e o que precisava ser buscado na hora. O conteúdo estável passou a chegar pronto, o dado crítico continuou atualizado, e o formulário ganhou validação de verdade.",
    delivery: [
      "Fluxo de contratação com validação",
      "E-mail automático a cada envio",
      "Recursos de acessibilidade",
      "Conversões rastreadas",
      "Peso da página controlado a cada entrega",
    ],
    capabilities: [
      "Performance",
      "Design de conversão",
      "Acessibilidade",
      "Rastreamento de conversão",
    ],
  },
  {
    slug: "institucional-telemetria-frota",
    title: "Um institucional que fala com cinco públicos sem ficar genérico",
    disclosure: "anonymized",
    authorizationOnFile: false,
    category: "sites",
    year: 2024,
    front: "sites",
    deliveryType: "Site institucional",
    challenge:
      "A empresa atendia mercados muito diferentes entre si e falava com todos na mesma página. O resultado era um texto que servia para qualquer um e não convencia ninguém.",
    solution:
      "Organizamos a informação por público, mantendo um único núcleo de produto explicado na linguagem de cada um. Quem chega reconhece o próprio problema na primeira tela.",
    delivery: [
      "Uma jornada por público atendido",
      "Integração com a área de cliente existente",
      "Estrutura de captura de contato qualificado",
    ],
    capabilities: [
      "Arquitetura de informação",
      "Redação de estrutura",
      "Design de interface",
      "Integração",
    ],
  },
  {
    slug: "institucional-gestora-ativos-saude",
    title: "Institucional para um público que não lê página de agência",
    disclosure: "anonymized",
    authorizationOnFile: false,
    category: "sites",
    year: 2024,
    front: "sites",
    deliveryType: "Site institucional",
    challenge:
      "O público que a empresa precisava atrair desconfia de linguagem publicitária. O site tinha que transmitir sobriedade e credibilidade sem parecer que estava vendendo.",
    solution:
      "Tiramos o ornamento e deixamos a hierarquia tipográfica fazer o trabalho. A jornada inteira foi desenhada para um objetivo só: o contato qualificado.",
    delivery: [
      "Estrutura institucional focada em credibilidade",
      "Captura de contato",
      "Performance e encontrabilidade",
    ],
    capabilities: ["Direção de arte", "Hierarquia tipográfica", "Design de conversão"],
  },
  {
    slug: "plataforma-cifras-violao",
    title: "Aplicação completa construída de ponta a ponta",
    disclosure: "own_product",
    authorizationOnFile: false,
    category: "software",
    year: 2026,
    front: "sistemas",
    deliveryType: "Produto próprio",
    challenge:
      "Provar, fora de projeto de cliente, que damos conta de um produto inteiro: contas de usuário, banco de dados, leitura de arquivo e processamento de áudio, tudo na mesma entrega.",
    solution:
      "Construímos do login ao processamento pesado, com um motor próprio de cálculo e a interface que o torna simples de usar. O que é difícil ficou escondido atrás de uma tela que qualquer pessoa opera.",
    delivery: [
      "Contas e autenticação",
      "Importação a partir de documentos",
      "Motor de cálculo próprio",
      "Reconhecimento por áudio",
      "Testes de ponta a ponta",
    ],
    capabilities: [
      "Produto de ponta a ponta",
      "Autenticação",
      "Processamento de arquivo",
      "Processamento de áudio",
      "Testes automatizados",
    ],
  },
  {
    slug: "minerador-leads-b2b-regional",
    title: "De um mapa a uma lista de prospecção pronta para usar",
    disclosure: "own_product",
    authorizationOnFile: false,
    category: "automacoes",
    year: 2026,
    front: "automacoes",
    deliveryType: "Automação",
    challenge:
      "Transformar informação pública, suja e incompleta, em uma lista de prospecção que o time comercial consiga usar no mesmo dia, sem conferir linha por linha.",
    solution:
      "Automatizamos a busca por região e a qualificação, descartando o que não interessa antes de chegar à mão de alguém. O que sai é uma planilha pronta, não um dado bruto para alguém limpar.",
    delivery: [
      "Busca por localização e raio",
      "Qualificação automática",
      "Exportação pronta para o time comercial",
    ],
    capabilities: ["Automação de fluxo", "Qualificação de dados", "Integração"],
  },
  {
    slug: "agregador-vagas-motor-matching",
    title: "Motor que compara dezenas de fontes e declara a própria confiança",
    disclosure: "own_product",
    authorizationOnFile: false,
    category: "ia",
    year: 2026,
    front: "automacoes",
    deliveryType: "Motor de dados",
    challenge:
      "Reunir dezenas de fontes com formatos e qualidade completamente diferentes e, mesmo assim, produzir uma pontuação de compatibilidade em que dê para confiar.",
    solution:
      "O motor coleta em paralelo, tolera fonte que falha, remove duplicado e pontua de forma explicável. Quando a informação não dá base para uma nota alta, ele diz isso em vez de inventar confiança.",
    delivery: [
      "Coleta de dezenas de fontes com tolerância a falha",
      "Pontuação explicável, com confiança declarada",
      "Acesso protegido por token assinado",
      "Proteção contra requisição maliciosa",
    ],
    capabilities: [
      "Agregação de dados",
      "Motor de pontuação",
      "Segurança de aplicação",
      "Explicabilidade",
    ],
  },
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
