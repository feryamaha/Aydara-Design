import type { Metadata } from "next";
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
  // `absolute` evita o sufixo duplo: os titulos de `seo.ts` ja terminam em
  // "| Aydara", e o template do layout raiz acrescentaria outro.
  title: { absolute: seo?.title ?? "" },
  description: seo?.description,
  alternates: { canonical: "/sobre" },
};

/**
 * Medidas de `claude-design-nova-ui-aydara/Sobre.dc.html:19-54`.
 *
 * A abertura com frase de apresentacao e o bloco de principios no fim entraram em
 * 05/08/2026, quando o Fernando pediu copy de empresa no lugar da copy pessoal.
 */

export default function SobrePage() {
  return (
    <>
      <section className="mx-auto max-w-[1000px] @UltraWide:max-w-[1200px] px-[5%] pb-16 pt-[100px]">
        <p className="mb-5 font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
          {aboutEyebrow}
        </p>
        <h1 className="text-fluid-display font-semibold text-ink">{aboutTitle}</h1>
        <p className="mt-4 font-mono text-[16px] tracking-[0.02em] text-ink2">
          {aboutDescriptor}
        </p>

        <RevealGroup preset="blur" className="mt-12 flex max-w-[64ch] flex-col gap-5">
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
      </section>

      <AboutSections />

      <AboutPrinciples />

      <section className="px-[5%] py-24">
        <Reveal>
          <CtaBlock heading={{ title: aboutCtaTitle }} cta={aboutCta} size="md" />
        </Reveal>
      </section>
    </>
  );
}
