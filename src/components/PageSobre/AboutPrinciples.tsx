import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { aboutPrinciples, aboutPrinciplesHeading } from "@/data";

/**
 * Bloco de principios de /sobre.
 *
 * A forma vem do "Nossos valores" de `auclandesign.com/sobre`, lido em 05/08/2026: pilares
 * curtos e nomeados no fim da pagina. O texto e proprio; de la se tomou a estrutura, nao a
 * redacao.
 *
 * Bloco escuro, seguindo o ritmo de pontuacao do site (AGENTS.md invariante 13).
 */

export function AboutPrinciples() {
  return (
    <section className="bg-black px-[5%] py-[100px]">
      <div className="mx-auto max-w-containerLarge">
        <RevealGroup className="mb-14 max-w-[52ch]">
          <RevealItem>
            <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.1em] text-primary-300">
              {aboutPrinciplesHeading.eyebrow}
            </p>
          </RevealItem>

          <RevealLines
            lines={["No que a Aydara", "não abre mão"]}
            className="mb-5 text-[clamp(1.9rem,4.2vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-paper"
          />

          <RevealItem>
            <p className="text-[17px] leading-[1.6] text-neutral-300">
              {aboutPrinciplesHeading.subtitle}
            </p>
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="flex flex-col" stagger={0.08}>
          {aboutPrinciples.map((principle) => (
            <RevealItem key={principle.number}>
              <article className="grid gap-3 border-t border-neutral-800 py-8 @tablet:grid-cols-[auto_minmax(0,0.4fr)_minmax(0,1fr)] @tablet:items-start @tablet:gap-10">
                <span className="font-mono text-[14px] leading-none text-primary-300">
                  {principle.number}
                </span>
                <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-paper">
                  {principle.title}
                </h3>
                <p className="max-w-[58ch] text-[16px] leading-[1.65] text-neutral-300">
                  {principle.body}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="border-t border-neutral-800" />
      </div>
    </section>
  );
}
