import type { Metadata } from "next";
import { AboutSections } from "@/components/PageSobre/AboutSections";
import { CtaBlock } from "@/components/shared/CtaBlock";
import { Reveal } from "@/components/shared/Reveal";
import {
  aboutCta,
  aboutCtaTitle,
  aboutDescriptor,
  aboutEyebrow,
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

/** Medidas de `claude-design-nova-ui-aydara/Sobre.dc.html:19-54`. */

export default function SobrePage() {
  return (
    <>
      <section className="mx-auto max-w-[1000px] @UltraWide:max-w-[1200px] px-[5%] pb-20 pt-[100px]">
        <p className="mb-5 font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
          {aboutEyebrow}
        </p>
        <h1 className="text-fluid-display font-semibold text-ink">{aboutTitle}</h1>
        <p className="mt-4 font-mono text-[16px] tracking-[0.02em] text-ink2">
          {aboutDescriptor}
        </p>
      </section>

      <AboutSections />

      <section className="px-[5%] pb-24">
        <Reveal>
          <CtaBlock heading={{ title: aboutCtaTitle }} cta={aboutCta} size="md" />
        </Reveal>
      </section>
    </>
  );
}
