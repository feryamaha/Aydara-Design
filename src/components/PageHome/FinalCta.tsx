import { CtaBlock } from "@/components/shared/CtaBlock";
import { Container } from "@/components/ui/Container";
import { finalCtaContent } from "@/data/PageHome/technical-method";

export function FinalCta() {
  return (
    <section className="bg-base py-section-sm @tablet:py-section">
      <Container>
        <div className="flex flex-col gap-12 rounded-card border border-line bg-neutral-25 p-10 @tablet:p-16">
          <div className="flex flex-col gap-5">
            <span className="TypographyEyebrow">{finalCtaContent.eyebrow}</span>
            <h2 className="TypographyH1 max-w-[16ch]">{finalCtaContent.title}</h2>
            <p className="TypographyLead max-w-measure">{finalCtaContent.body}</p>
          </div>

          <div className="grid gap-gutter @mobile:grid-cols-2">
            {finalCtaContent.blocks.map((block) => (
              <div
                key={block.title}
                className="flex flex-col gap-3 border-t border-line pt-6"
              >
                <h3 className="TypographyH4">{block.title}</h3>
                <p className="TypographyBody">{block.body}</p>
              </div>
            ))}
          </div>

          <CtaBlock label={finalCtaContent.cta.label} href={finalCtaContent.cta.href} />
        </div>
      </Container>
    </section>
  );
}
