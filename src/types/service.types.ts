import type { ServiceFront } from "./project.types";

/**
 * Bloco extra exclusivo de uma frente. Modelado como dado, nunca como
 * condicional por slug espalhada na UI. Ver SPEC_001 R32.
 */
export type ExtraBlockKind = "list" | "table" | "statement";

export interface ExtraBlockRow {
  term: string;
  description: string;
}

export interface ExtraBlock {
  kind: ExtraBlockKind;
  eyebrow?: string;
  title: string;
  body?: string;
  items?: readonly string[];
  rows?: readonly ExtraBlockRow[];
}

export interface ServiceDetail {
  included: readonly string[];
  notIncluded: readonly string[];
  signals: readonly string[];
  extraBlocks: readonly ExtraBlock[];
}

export interface Service {
  slug: ServiceFront;
  /** rotulo de indice, ex.: "001" */
  number: string;
  title: string;
  /** titulo curto para menu e rodape */
  shortTitle: string;
  /** paragrafo que abre com "Quando ..." */
  intro: string;
  /**
   * Etiquetas curtas da linha da Home (`Home.dc.html:300-303`), 4 por frente.
   * Sao deliberadamente mais curtas que `applications`, que alimenta a pagina
   * de detalhe (`Solucoes.dc.html:111,118,125,132`) com 5 itens.
   */
  homeTags: readonly string[];
  applications: readonly string[];
  detail: ServiceDetail;
}
