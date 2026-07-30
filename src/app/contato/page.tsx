import type { Metadata } from "next";
import { ContactChannels } from "@/components/PageContato/ContactChannels";
import { ContactForm } from "@/components/PageContato/ContactForm";
import { RevealGroup, RevealItem } from "@/components/shared/Reveal";
import { contactHeading, getSeoByPath } from "@/data";

const seo = getSeoByPath("/contato");

export const metadata: Metadata = {
  // `absolute` evita o sufixo duplo: os titulos de `seo.ts` ja terminam em
  // "| Aydara", e o template do layout raiz acrescentaria outro.
  title: { absolute: seo?.title ?? "" },
  description: seo?.description,
  alternates: { canonical: "/contato" },
};

/** Medidas de `claude-design-nova-ui-aydara/Contato.dc.html:23-88`. */

export default function ContatoPage() {
  return (
    <>
      <section className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] pb-14 pt-[100px]">
        <p className="mb-5 font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
          {contactHeading.eyebrow}
        </p>
        <h1 className="mb-5 max-w-[760px] text-[clamp(2.6rem,6.4vw,5rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink">
          {contactHeading.title}
        </h1>
        <p className="max-w-[60ch] text-[18px] leading-[1.5] text-ink2">
          {contactHeading.subtitle}
        </p>
      </section>

      <RevealGroup
        className="mx-auto grid max-w-containerLarge @UltraWide:max-w-containerXLarge gap-14 px-[5%] pb-[120px] @tablet:grid-cols-[1.5fr_1fr]"
        stagger={0.12}
      >
        <RevealItem preset="blur">
          <ContactForm />
        </RevealItem>
        <RevealItem preset="scale">
          <ContactChannels />
        </RevealItem>
      </RevealGroup>
    </>
  );
}
