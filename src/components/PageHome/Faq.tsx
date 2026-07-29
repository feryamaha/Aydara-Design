import { FaqList } from "@/components/shared/FaqList";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { faqHeading, faqItems } from "@/data/faq";

export function Faq() {
  return (
    <section className="bg-surface py-section-sm @tablet:py-section">
      <Container>
        <div className="grid gap-12 @tablet:grid-cols-12 @tablet:gap-6">
          <div className="@tablet:col-span-5">
            <SectionHeader
              title={faqHeading.title}
              subtitle={faqHeading.subtitle}
              size="display"
            />
          </div>
          <div className="@tablet:col-span-7">
            <FaqList items={faqItems} />
          </div>
        </div>
      </Container>
    </section>
  );
}
