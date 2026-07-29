import type { Project, SectionHeading } from "@/types";

/**
 * Seção 3 de CONTEUDO-SITE.md, literal.
 * Cinco `anonymized` e três `own_product`. Nenhum é `public`, nenhum nomeia
 * cliente e nenhum tem autorização arquivada, portanto `authorizationOnFile`
 * é `false` em todos. A trava de sigilo em `src/lib/project-disclosure.ts`
 * existe mesmo assim, para o cadastro futuro.
 */

export const projectsHeading: SectionHeading = {
  eyebrow: "(2024-2026)",
  title: "Projetos.",
  subtitle: "Contextos diferentes, times diferentes, o mesmo padrão de execução.",
};

export const projects: readonly Project[] = [
  {
    slug: "portal-multiservico-saude-suplementar",
    title: "Portal multi-serviço com cinco perfis de acesso",
    disclosure: "anonymized",
    authorizationOnFile: false,
    sector: "Saúde suplementar odontológica",
    scale: "Operadora nacional",
    year: 2025,
    front: "sistemas",
    deliveryType: "Portal autenticado",
    challenge:
      "Cinco tipos de usuário com necessidades incompatíveis dividiam um portal legado: beneficiário, dentista, corretor, empresa e representante. Sem separação de responsabilidade e sem reuso de componente, cada ajuste em um perfil arriscava quebrar os outros quatro.",
    solution:
      "Portal autenticado em Next.js App Router, com arquitetura em camadas e contratos explícitos entre UI, hooks, serviços e tipos. Matriz de permissão verificada no servidor, e um Design System tipado reaproveitado entre os cinco perfis, o que transformou cada novo perfil em composição em vez de reescrita.",
    delivery: [
      "Protocolos, guias e boletos",
      "Agendamento",
      "Gestão de pacientes",
      "Busca de rede credenciada com geolocalização",
      "Editor de conteúdo rico para as áreas administrativas",
      "Telemetria de uso",
      "Suíte de testes por perfil",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "React Hook Form",
      "Zod",
      "Google Maps API",
    ],
  },
  {
    slug: "portal-multiservico-segundo-cliente",
    title: "Mesma arquitetura, segundo cliente",
    disclosure: "anonymized",
    authorizationOnFile: false,
    sector: "Odontologia",
    scale: "Operadora regional",
    year: 2025,
    front: "sistemas",
    deliveryType: "Portal autenticado",
    challenge:
      "Repetir para outra operadora o portal multi-perfil, sem recomeçar do zero e sem transformar o produto anterior num molde rígido que não servisse ao novo contexto.",
    solution:
      "Reuso da arquitetura em camadas e do Design System tipado, com a camada de regra de negócio substituída. O que era específico do primeiro cliente ficou isolado atrás de contrato, e o que era estrutural virou base compartilhada.",
    delivery: [
      "Portal com os mesmos cinco perfis, regras próprias do cliente",
      "Design System reaproveitado",
      "Suíte de testes por perfil",
    ],
    whyItMatters:
      "É a prova de que a arquitetura aguenta reuso real entre clientes diferentes. É isso que sustenta prazo e custo competitivos sem cortar qualidade.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Zod"],
  },
  {
    slug: "hotsite-contratacao-planos",
    title: "Hotsite de contratação com arquitetura híbrida",
    disclosure: "anonymized",
    authorizationOnFile: false,
    sector: "Saúde suplementar odontológica",
    scale: "Operadora nacional",
    year: 2025,
    front: "sites",
    deliveryType: "Hotsite de vendas",
    challenge:
      "Uma página de contratação precisa de duas coisas que brigam entre si: carregar instantaneamente para não queimar o investimento em tráfego, e trabalhar com dado que muda o tempo todo.",
    solution:
      "Separação estratégica entre renderização de servidor e de cliente, decidida campo a campo por critério de performance e criticidade. O conteúdo estável vai estático, o dado crítico vai dinâmico, e o formulário valida em runtime antes de tocar qualquer regra.",
    delivery: [
      "Fluxo de contratação com validação em runtime",
      "E-mail transacional",
      "Widget de acessibilidade",
      "Análise de bundle no processo de entrega",
      "Eventos de conversão rastreados",
    ],
    stack: ["Next.js App Router", "React", "TypeScript", "Tailwind", "Zod", "Nodemailer"],
  },
  {
    slug: "institucional-telemetria-frota",
    title: "Institucional com verticais por setor",
    disclosure: "anonymized",
    authorizationOnFile: false,
    sector: "Rastreamento e telemetria de frota",
    scale: "Empresa nacional, atuação desde 2012",
    year: 2024,
    front: "sites",
    deliveryType: "Site institucional",
    challenge:
      "Uma empresa que atende telecom, agronegócio, transporte de carga, transporte público e corporativo não pode falar com todos esses públicos na mesma página sem virar genérica para todo mundo.",
    solution:
      "Arquitetura de informação organizada por vertical, com o mesmo núcleo de produto explicado na linguagem de cada setor. Integração com o portal autenticado existente e com a emissão de fatura, sem duplicar sistema.",
    delivery: [
      "Páginas por vertical de mercado",
      "Integração com portal de cliente",
      "Estrutura de captura de contato qualificado",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    slug: "institucional-gestora-ativos-saude",
    title: "Institucional para gestora de investimento",
    disclosure: "anonymized",
    authorizationOnFile: false,
    sector: "Investimento em ativos de saúde",
    scale: "Gestora middle market",
    year: 2024,
    front: "sites",
    deliveryType: "Site institucional",
    challenge:
      "Público investidor não lê página com linguagem de agência. O site precisava transmitir sobriedade e credibilidade, e converter contato qualificado sem parecer que estava vendendo.",
    solution:
      "Institucional minimalista, hierarquia tipográfica forte, sem ornamento. Toda a jornada desenhada para um único objetivo: contato qualificado de investidor.",
    delivery: [
      "Estrutura institucional com foco em credibilidade",
      "Captura de contato",
      "Performance e SEO técnico",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    slug: "plataforma-cifras-violao",
    title: "Plataforma de cifras com transposição e detecção de tom",
    disclosure: "own_product",
    authorizationOnFile: false,
    sector: "Educação musical",
    year: 2026,
    front: "sistemas",
    deliveryType: "Aplicação web completa",
    challenge:
      "Construir uma aplicação completa de ponta a ponta, com autenticação, banco de dados, processamento de arquivo e processamento de áudio, para provar a capacidade de produto fora de projeto de cliente.",
    solution:
      "Aplicação com autenticação, banco Postgres serverless com ORM, leitura de PDF e DOCX para importação de cifras, motor de transposição com cálculo de capotraste e shapes por afinação, e detecção de tom por análise de áudio.",
    delivery: [
      "Autenticação e contas",
      "Importação de cifra a partir de PDF e DOCX",
      "Motor de transposição e progressões",
      "Detecção de tom por áudio",
      "Suíte de testes de motor, parsers, progressões e ponta a ponta",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Postgres serverless",
      "Drizzle ORM",
      "NextAuth",
      "pdfjs",
      "Zod",
    ],
  },
  {
    slug: "minerador-leads-b2b-regional",
    title: "Minerador de leads B2B por região",
    disclosure: "own_product",
    authorizationOnFile: false,
    sector: "Prospecção e dados",
    year: 2026,
    front: "automacoes",
    deliveryType: "Aplicação com integração de API",
    challenge:
      "Transformar um mapa em uma lista de prospecção qualificada, o que significa lidar com dado externo sujo, incompleto e inconsistente.",
    solution:
      "Integração com API de geolocalização para busca por raio, classificação automática filtrando empresas sem presença digital ou sem operação ativa, e exportação em planilha pronta para uso comercial.",
    delivery: [
      "Busca por localização e raio",
      "Qualificação automática de empresas",
      "Exportação em CSV e XLSX",
    ],
    stack: ["Next.js", "TypeScript", "Google Places API", "Zod"],
  },
  {
    slug: "agregador-vagas-motor-matching",
    title: "Agregador com motor de matching determinístico",
    disclosure: "own_product",
    authorizationOnFile: false,
    sector: "Recrutamento e dados",
    year: 2026,
    front: "automacoes",
    deliveryType: "Motor de dados e agregação",
    challenge:
      "Agregar dezenas de fontes públicas com formatos, qualidade e disponibilidade completamente diferentes, e produzir a partir disso uma pontuação de compatibilidade em que dê para confiar.",
    solution:
      "Fan-out com tolerância a falha por fonte, deduplicação, e um motor de pontuação determinístico que declara a própria confiança quando o anúncio não trouxe evidência suficiente. Coleta com robots.txt respeitado, limitação por host e cache.",
    delivery: [
      "Agregação de dezenas de fontes",
      "Motor de pontuação com confiança declarada",
      "Autenticação com token assinado",
      "Proteção anti-SSRF e limitação de requisição",
      "Internacionalização em paridade",
    ],
    stack: ["Next.js", "TypeScript", "Zod", "HMAC-SHA256"],
  },
] as const;

export const featuredProjectSlugs: readonly string[] = [
  "portal-multiservico-saude-suplementar",
  "hotsite-contratacao-planos",
  "institucional-telemetria-frota",
] as const;

export const projectsIndexLink = {
  label: "Ver todos os projetos",
  href: "/projetos",
} as const;
