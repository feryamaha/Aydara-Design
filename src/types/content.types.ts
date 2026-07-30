export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Contratos das secoes desenhadas em `claude-design-nova-ui-aydara/`.
 * Vivem aqui, e nao dentro dos componentes, pela regra de UI separation.
 */

export interface HeroContent {
  eyebrow: string;
  /** o `h1` chega quebrado em duas linhas, como no prototipo */
  titleLines: readonly string[];
  lead: string;
  cardText: string;
  cta: CtaLink;
  place: string;
  video: {
    src: string;
    poster?: string;
  };
}

/** Cartao de WhyAydara: etiqueta "Na pratica", titulo e corpo. */
export interface PracticeCard {
  id: string;
  tag: string;
  title: string;
  body: string;
}

/** Item numerado de TechnicalMethod: "01" a "06". */
export interface MethodItem {
  number: string;
  title: string;
  body: string;
}

export interface ProblemContent {
  title: string;
  body: string;
  differentials: readonly string[];
}

/** Bloco editorial da pagina /sobre, com titulo mono em acento. */
export interface AboutSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
}

export interface EngagementModel {
  slug: string;
  name: string;
  description: string;
  /** selo de formato exclusivo da casa */
  exclusive: boolean;
}

export interface SectionHeading {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  counter?: string;
}

export interface NumberedCard {
  index: string;
  kicker: string;
  title: string;
  body: string;
}

export interface NamedItem {
  title: string;
  body: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SeoRoute {
  path: string;
  title: string;
  description: string;
}

export interface LegalSectionContent {
  heading: string;
  body: readonly string[];
}

export interface LegalPageContent {
  title: string;
  updatedAt: string;
  sections: readonly LegalSectionContent[];
}

export interface SelectOption {
  value: string;
  label: string;
}
