import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { methodHeading, methodItems } from "@/data";

/**
 * Grade de seis itens numerados, com divisores de 1px feitos por `gap` sobre fundo
 * `line`. Medidas de `claude-design-nova-ui-aydara/Home.dc.html:158-175`.
 */

export function TechnicalMethod() {
  return (
    <section className="bg-surface px-[5%] py-[110px]">
      <div className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge">
        <RevealGroup>
          <RevealItem className="mb-4">
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
              {methodHeading.eyebrow}
            </p>
          </RevealItem>

          <RevealLines
            lines={["O que separa", "protótipo de produto"]}
            className="max-w-[18ch] text-[clamp(2.4rem,5.4vw,4rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink"
          />

          <RevealItem preset="blur" className="mb-14 mt-8 max-w-[62ch]">
            <p className="text-[17px] leading-[1.6] text-ink2">
              {methodHeading.subtitle}
            </p>
          </RevealItem>

          <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line @mobile:grid-cols-2 @tablet:grid-cols-3">
            {methodItems.map((item) => (
              <RevealItem key={item.number} className="bg-neutral-25">
                <article className="group flex h-full flex-col gap-2.5 bg-neutral-25 p-8 transition-colors duration-300 hover:bg-ink">
                  <span className="font-mono text-[12px] text-primary-600 transition-colors duration-300 group-hover:text-primary-300">
                    {item.number}
                  </span>
                  <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-paper">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-ink2 transition-colors duration-300 group-hover:text-neutral-300">
                    {item.body}
                  </p>
                </article>
              </RevealItem>
            ))}
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
