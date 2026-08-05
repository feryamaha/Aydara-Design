import { Container } from "@/components/ui/Container";
import { CtaBlock } from "@/components/shared/CtaBlock";
import { Reveal } from "@/components/shared/Reveal";
import { finalCta, finalCtaHeading } from "@/data";

export function FinalCta() {
  return (
    <Container as="section" className="pb-24">
      <Reveal>
        <CtaBlock heading={finalCtaHeading} cta={finalCta} size="lg" />
      </Reveal>
    </Container>
  );
}
