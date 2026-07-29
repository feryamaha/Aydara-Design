import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { whyCards, whyCardsLabel, whyHeading } from "@/data/PageHome/why-aydara";

export function WhyAydara() {
  return (
    <section className="bg-base py-section-sm @tablet:py-section">
      <Container>
        <div className="flex flex-col gap-12">
          <SectionHeader
            eyebrow={whyHeading.eyebrow}
            title={whyHeading.title}
            subtitle={whyHeading.subtitle}
          />

          <div className="flex flex-col gap-6">
            <h3 className="TypographyEyebrow">{whyCardsLabel}</h3>

            <div className="grid gap-gutter @tablet:grid-cols-3">
              {whyCards.map((card) => (
                <article
                  key={card.index}
                  className="group flex flex-col gap-5 rounded-card border border-line bg-neutral-25 p-8 transition-colors duration-200 hover:bg-black"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="TypographyEyebrow group-hover:text-white/60">{card.kicker}</span>
                    <span className="TypographyIndex group-hover:text-white/50">{card.index}</span>
                  </div>
                  <h4 className="TypographyH3 group-hover:text-white">{card.title}</h4>
                  <p className="TypographyBody group-hover:text-white/70">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
