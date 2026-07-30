import { CtaBlock } from "@/components/shared/CtaBlock";
import { Reveal } from "@/components/shared/Reveal";
import { finalCta, finalCtaHeading } from "@/data";

/**
 * Fechamento da Home: bloco escuro com CTA claro, contraste invertido do resto do site.
 * Medidas de `claude-design-nova-ui-aydara/Home.dc.html:203-214`.
 */

export function FinalCta() {
  return (
    // respiro real antes do rodape: o bloco escuro do CTA e o rodape escuro estavam
    // encostados (gap medido de 0px), e os dois liam como um bloco so
    <section className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] pb-24">
      <Reveal>
        <CtaBlock heading={finalCtaHeading} cta={finalCta} size="lg" />
      </Reveal>
    </section>
  );
}
