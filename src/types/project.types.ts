/**
 * Contrato de projeto do portfolio.
 *
 * `clientName` e `clientLogo` so podem chegar a UI atraves de `SafeProject`,
 * produzido por `resolveProjectDisclosure`. O tipo seguro nao declara esses campos,
 * o que transforma vazamento de marca de cliente em erro de compilacao.
 * Ver AGENTS.md invariante 12.
 */

export type Disclosure = "public" | "anonymized" | "own_product";

export type ServiceFront = "sites" | "sistemas" | "modernizacao" | "automacoes";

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
  | "dashboards"
  | "sistemas"
  | "software"
  | "automacoes"
  | "ia";

export interface ProjectCategoryMeta {
  slug: ProjectCategory;
  label: string;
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
  /** true quando a trava removeu algum campo de marca */
  redacted: boolean;
}
