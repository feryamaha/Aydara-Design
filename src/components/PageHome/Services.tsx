import { EditorialRow } from "@/components/shared/EditorialRow";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { services, servicesHeading } from "@/data";

/**
 * Lista editorial das quatro frentes, full-width e numerada.
 * Nao e grade de cartoes: `claude-design-nova-ui-aydara/Home.dc.html:63-91`.
 *
 * O titulo passou a entrar por mascara, linha a linha, no gesto lido em `insany.com.br`.
 */

export function Services() {
  return (
    <section className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] pb-[100px] pt-[120px]">
      <RevealGroup>
        <RevealItem className="mb-4">
          <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
            {servicesHeading.eyebrow}
          </p>
        </RevealItem>

        <RevealLines
          lines={["Quatro frentes.", "Uma engenharia", "por trás de todas."]}
          className="mb-16 max-w-[16ch] text-[clamp(2.4rem,5.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink"
        />

        <div className="flex flex-col">
          {services.map((service) => (
            <RevealItem key={service.slug}>
              <EditorialRow
                number={service.number}
                title={service.title}
                body={service.intro}
                tags={service.homeTags}
              />
            </RevealItem>
          ))}
          <div className="border-t border-line" />
        </div>
      </RevealGroup>
    </section>
  );
}
