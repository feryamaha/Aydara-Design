import type { Metadata } from "next";
import { CredibilityStrip } from "@/components/PageHome/CredibilityStrip";
import { Engagement } from "@/components/PageHome/Engagement";
import { Faq } from "@/components/PageHome/Faq";
import { FinalCta } from "@/components/PageHome/FinalCta";
import { Hero } from "@/components/PageHome/Hero";
import { Problem } from "@/components/PageHome/Problem";
import { Services } from "@/components/PageHome/Services";
import { TechnicalMethod } from "@/components/PageHome/TechnicalMethod";
import { WhyAydara } from "@/components/PageHome/WhyAydara";
import { getSeoByPath } from "@/data/seo";

const seo = getSeoByPath("/");

export const metadata: Metadata = {
  title: seo?.title ? { absolute: seo.title } : undefined,
  description: seo?.description,
  alternates: { canonical: "/" },
};

/**
 * Home, onze seções na ordem do PROMPT-INICIAL.
 * A décima primeira é o rodapé, que vive no layout raiz.
 * Sem seção de depoimento e sem contador numérico: não há depoimento
 * autorizado nem número consolidado verdadeiro.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      {/* <CredibilityStrip /> */}
      {/* <FeaturedProjects /> */}
      <Services />
      <WhyAydara />
      <Problem />
      <Engagement />
      <TechnicalMethod />
      <Faq />
      <FinalCta />
    </>
  );
}
