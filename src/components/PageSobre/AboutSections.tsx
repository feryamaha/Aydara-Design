import { RevealGroup, RevealItem } from "@/components/shared/Reveal";
import { aboutSections } from "@/data";

/**
 * Blocos editoriais de /sobre, com titulo mono em acento.
 * Medidas de `claude-design-nova-ui-aydara/Sobre.dc.html:25-47`.
 * O primeiro paragrafo do primeiro bloco tem corpo maior, como no prototipo.
 */

export function AboutSections() {
  return (
    <section className="mx-auto flex max-w-[900px] @UltraWide:max-w-[1100px] flex-col gap-16 px-[5%] pb-[100px]">
      <RevealGroup preset="blur" className="flex flex-col gap-16" stagger={0.12}>
        {aboutSections.map((section, index) => (
          <RevealItem key={section.id} preset="blur">
            <article>
              <h2 className="mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-primary-500">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraph}
                  className={`max-w-[64ch] leading-[1.6] ${
                    index === 0 ? "text-[19px] text-ink" : "text-[17px] text-ink2"
                  } ${paragraphIndex > 0 ? "mt-4" : ""}`}
                >
                  {paragraph}
                </p>
              ))}
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
