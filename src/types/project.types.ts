export type Disclosure = "public" | "anonymized" | "own_product";

export type ProjectCategory = "sites" | "landing-pages" | "app-mobile" | "dashboards";

export type ServiceFront = ProjectCategory;

export interface ProjectCategoryMeta {
  slug: ProjectCategory;
  label: string;
}

export interface ProjectMedia {
  src: string;
  alt: string;
  showsClientBrand: boolean;
}

export interface ProjectType {
  slug: ProjectCategory;

  number: string;
  title: string;

  shortTitle: string;
  disclosure: Disclosure;
  authorizationOnFile: boolean;
  clientName?: string;
  clientLogo?: string;
  media?: readonly ProjectMedia[];

  cover: string;

  summary: string;
  disciplines: readonly string[];

  whatItIs: readonly string[];

  purpose: string;

  signals: readonly string[];

  applications: readonly string[];

  notIncluded: readonly string[];
}

export interface SafeProjectType {
  slug: ProjectCategory;
  number: string;
  title: string;
  shortTitle: string;
  disclosure: Disclosure;
  media: readonly ProjectMedia[];
  cover: string;
  summary: string;
  disciplines: readonly string[];
  whatItIs: readonly string[];
  purpose: string;
  signals: readonly string[];
  applications: readonly string[];
  notIncluded: readonly string[];

  redacted: boolean;
}

export interface ProcessStep {
  number: string;

  name: string;

  body: string;

  outputs: readonly string[];
}

export interface DeliverableItem {
  title: string;
  body: string;
}
