import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { AboutPrinciples } from "@/components/PageSobre/AboutPrinciples";
import { AboutSections } from "@/components/PageSobre/AboutSections";
import { CtaBlock } from "@/components/shared/CtaBlock";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/Reveal";
import {
  aboutCta,
  aboutCtaTitle,
  aboutDescriptor,
  aboutEyebrow,
  aboutIntro,
  aboutTitle,
  getSeoByPath,
} from "@/data";

const seo = getSeoByPath("/sobre");

export const metadata: Metadata = {
  title: { absolute: seo?.title ?? "" },
  description: seo?.description,
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <>
      <Container as="section" className="pb-16 pt-[100px]">
        <p className="mb-5 font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
          {aboutEyebrow}
        </p>
        <h1 className="text-fluid-display font-semibold text-ink">{aboutTitle}</h1>
        <p className="mt-4 font-mono text-[16px] tracking-[0.02em] text-ink2">
          {aboutDescriptor}
        </p>

        <RevealGroup preset="blur" className="mt-12 flex flex-col gap-5">
          <RevealItem preset="blur">
            <p className="text-[clamp(1.25rem,2.6vw,1.75rem)] font-medium leading-[1.35] tracking-[-0.025em] text-ink">
              {aboutIntro.lead}
            </p>
          </RevealItem>

          {aboutIntro.body.map((paragrafo) => (
            <RevealItem key={paragrafo} preset="blur">
              <p className="text-[18px] leading-[1.65] text-ink2">{paragrafo}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>

      <AboutSections />

      <AboutPrinciples />

      <Container as="section" className="py-24">
        <Reveal>
          <CtaBlock heading={{ title: aboutCtaTitle }} cta={aboutCta} size="md" />
        </Reveal>
      </Container>
    </>
  );
}
