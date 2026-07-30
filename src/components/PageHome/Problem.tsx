import { CheckList } from "@/components/shared/CheckList";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { problemContent } from "@/data";

/**
 * Bloco escuro de pontuacao, em duas colunas.
 * Medidas de `claude-design-nova-ui-aydara/Home.dc.html:117-133`.
 */

export function Problem() {
  return (
    <section className="bg-black px-[5%] py-[110px] text-neutral-50">
      <RevealGroup className="mx-auto grid max-w-containerLarge @UltraWide:max-w-containerXLarge gap-14 @tablet:grid-cols-2">
        <div className="flex flex-col gap-5">
          <RevealLines
            lines={["Seu projeto", "travou?"]}
            className="text-[clamp(2.4rem,5.2vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-neutral-50"
          />
          <RevealItem preset="blur">
            <p className="max-w-[52ch] text-[17px] leading-[1.6] text-neutral-50/65">
              {problemContent.body}
            </p>
          </RevealItem>
        </div>

        <RevealItem>
          <CheckList items={problemContent.differentials} tone="dark" />
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
