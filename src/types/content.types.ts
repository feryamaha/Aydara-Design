export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
