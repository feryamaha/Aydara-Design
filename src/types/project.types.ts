/**
 * Contrato de projeto do portfolio.
 *
 * `clientName` e `clientLogo` so podem chegar a UI atraves de `SafeProject`,
 * produzido por `resolveProjectDisclosure`. O tipo seguro nao declara esses campos,
 * o que transforma vazamento de marca de cliente em erro de compilacao.
 * Ver AGENTS.md invariante 12.
 */

export type Disclosure = "public" | "anonymized" | "own_product";

/**
 * As frentes de servico da Aydara. Ordem literal do Fernando em 30/07/2026, que substitui
 * as quatro frentes anteriores (AGENTS.md invariante 5, emendada por esta ordem):
 * Sites, Landing pages, Sistemas, Dashboards, App mobile e Integracao com IA.
 * "Automacoes" saiu: o que a Aydara presta e integracao com IA, que nao e a mesma coisa.
 *
 * Sao os mesmos seis slugs de `ProjectCategory`, de proposito: cada frente de servico tem
 * um case correspondente em /projetos.
 */
export type ServiceFront =
  | "sites"
  | "landing-pages"
  | "sistemas"
  | "dashboards"
  | "app-mobile"
  | "ia";

/**
 * Categoria do que foi entregue, **agnostica de setor, de stack e de linguagem**.
 *
 * Ordem literal do Fernando em 30/07/2026: "site e site nao importa o nicho ou setor".
 * O portfolio anterior classificava por setor do cliente ("Saude suplementar
 * odontologica") e listava tecnologia item a item, o que prendia a Aydara a um nicho e a
 * uma stack. Quem escolhe a tecnologia e o cliente; o que a Aydara publica e o tipo de
 * produto que sabe entregar.
 */
export type ProjectCategory =
  | "sites"
  | "landing-pages"
  | "sistemas"
  | "dashboards"
  | "app-mobile"
  | "ia";

export interface ProjectCategoryMeta {
  slug: ProjectCategory;
  label: string;
}

/**
 * Bloco de entregavel dentro do case, no padrao de `auclandesign.com/cases/Owna`:
 * etiqueta curta, disciplina, titulo forte e narrativa. E o que da a estrutura mais rica
 * que a da Insany, que trabalha so com narrativa linear.
 */
export interface CaseBlock {
  id: string;
  /** etiqueta curta, ex.: "Descoberta" */
  eyebrow: string;
  /** disciplina, ex.: "Design de produto" */
  discipline: string;
  title: string;
  body: string;
}

/** Item numerado da lista de entregaveis, o gesto "1 2 3 4" da Auclan. */
export interface CaseFeature {
  number: string;
  title: string;
  body: string;
}

/**
 * Ficha tecnica do topo do case, no padrao da Insany: Ano, Industria, Servico, Solucao.
 * A Aydara nao publica industria de cliente (invariante 12), entao o campo equivalente
 * aqui e o tipo de entrega.
 */
export interface CaseFact {
  label: string;
  value: string;
}

export interface ProjectMedia {
  src: string;
  alt: string;
  showsClientBrand: boolean;
}

export interface Project {
  slug: string;
  title: string;
  disclosure: Disclosure;
  authorizationOnFile: boolean;
  clientName?: string;
  clientLogo?: string;
  /** categoria agnostica, no lugar do setor do cliente */
  category: ProjectCategory;
  year: number;
  front: ServiceFront;
  /** rotulo curto do que foi entregue, ex.: "Portal autenticado" */
  deliveryType: string;
  challenge: string;
  solution: string;
  delivery: readonly string[];
  /**
   * O que a Aydara fez, em capacidade e nao em tecnologia:
   * "Arquitetura de informacao", "Design de interface", "Integracoes".
   * Substitui o antigo `stack`, que prendia o portfolio a uma linguagem.
   */
  capabilities: readonly string[];
  media?: readonly ProjectMedia[];

  /** capa do cartao e do topo do case */
  cover: string;
  /** frase de abertura do case, equivalente a "Introducao" da Insany */
  intro: string;
  /** ficha tecnica do topo */
  facts: readonly CaseFact[];
  /** o cenario, equivalente a "O cenario" da Insany */
  scenarioTitle: string;
  scenarioBody: string;
  /** o que precisa ser resolvido, equivalente a "Desafios" da Insany */
  challengesTitle: string;
  challenges: readonly string[];
  /** blocos por entregavel, o gesto da Auclan */
  blocks: readonly CaseBlock[];
  /** lista numerada de entregaveis, o gesto da Auclan */
  features: readonly CaseFeature[];
  /** fecho, equivalente a "Resultados" da Insany */
  resultsTitle: string;
  resultsBody: string;
}

/**
 * Projecao segura. Sem `clientName`, sem `clientLogo`, e com `media` ja filtrada.
 * E o unico tipo que os componentes de projeto aceitam.
 */
export interface SafeProject {
  slug: string;
  title: string;
  disclosure: Disclosure;
  category: ProjectCategory;
  year: number;
  front: ServiceFront;
  deliveryType: string;
  challenge: string;
  solution: string;
  delivery: readonly string[];
  capabilities: readonly string[];
  media: readonly ProjectMedia[];
  cover: string;
  intro: string;
  facts: readonly CaseFact[];
  scenarioTitle: string;
  scenarioBody: string;
  challengesTitle: string;
  challenges: readonly string[];
  blocks: readonly CaseBlock[];
  features: readonly CaseFeature[];
  resultsTitle: string;
  resultsBody: string;
  /** true quando a trava removeu algum campo de marca */
  redacted: boolean;
}
