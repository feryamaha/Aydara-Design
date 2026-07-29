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
  sector: string;
  scale?: string;
  year: number;
  front: ServiceFront;
  deliveryType: string;
  challenge: string;
  solution: string;
  delivery: readonly string[];
  whyItMatters?: string;
  stack: readonly string[];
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
  sector: string;
  scale?: string;
  year: number;
  front: ServiceFront;
  deliveryType: string;
  challenge: string;
  solution: string;
  delivery: readonly string[];
  whyItMatters?: string;
  stack: readonly string[];
  media: readonly ProjectMedia[];
  /** true quando a trava removeu algum campo de marca */
  redacted: boolean;
}
