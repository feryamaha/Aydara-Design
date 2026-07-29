import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { methodHeading, methodItems } from "@/data/PageHome/technical-method";

/** Bloco claro, seis itens. */
export function TechnicalMethod() {
  return (
    <section className="bg-base py-section-sm @tablet:py-section">
      <Container>
        <div className="flex flex-col gap-14">
          <SectionHeader
            eyebrow={methodHeading.eyebrow}
            title={methodHeading.title}
            subtitle={methodHeading.subtitle}
          />

          <div className="grid gap-gutter @mobile:grid-cols-2 @tablet:grid-cols-3">
            {methodItems.map((item, index) => (
              <article
                key={item.title}
                className="group flex flex-col gap-4 rounded-card border border-line bg-neutral-25 p-8 transition-colors duration-200 hover:bg-black"
              >
                <span className="TypographyIndex group-hover:text-white/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="TypographyH4 group-hover:text-white">{item.title}</h3>
                <p className="TypographyBody group-hover:text-white/70">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
