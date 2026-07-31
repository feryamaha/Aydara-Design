/** Barrel unico da camada de dados (Arquitetura-pastas-arquivos.md). */

export { siteConfig, type SiteConfig } from "./site-config";
export {
  footerContactHeading,
  footerNavHeading,
  footerSolutions,
  footerSolutionsHeading,
  headerCta,
  legalNav,
  mainNav,
} from "./nav-config";
export { uiStrings } from "./ui-strings";
export { getSeoByPath, seoRoutes } from "./seo";
export {
  getServiceBySlug,
  services,
  servicesHeading,
  solutionDetailLabels,
  solutionIndexIntro,
  solutionsCta,
  solutionsPageHeading,
} from "./services";
export {
  getOtherProjects,
  getProjectBySlug,
  projectCategories,
  projectCategoryLabel,
  projectCoverImage,
  projectDetailLabels,
  projectFilterAllLabel,
  projects,
  projectsHeading,
} from "./projects";
export { faqHeading, faqIntro, faqItems } from "./faq";
export {
  engagementExclusiveLabel,
  engagementHeading,
  engagementModels,
} from "./engagement-models";
export { privacyPolicy, termsOfUse } from "./legal";

export { heroContent } from "./PageHome/hero";
export { whyCards, whyHeading } from "./PageHome/why-aydara";
export { problemContent } from "./PageHome/problem";
export { methodHeading, methodItems } from "./PageHome/technical-method";
export { finalCta, finalCtaHeading } from "./PageHome/final-cta";

export {
  aboutCta,
  aboutCtaTitle,
  aboutDescriptor,
  aboutEyebrow,
  aboutSections,
  aboutTitle,
} from "./PageSobre/about";

export {
  contactChannels,
  contactFieldLabels,
  contactHeading,
  contactPageContent,
  contactSuccess,
  deadlineOptions,
  frontOptions,
  operationSizeOptions,
} from "./PageContato/contact-form";
