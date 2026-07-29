import { CtaBlock } from "@/components/shared/CtaBlock";
import { EngagementCard } from "@/components/shared/EngagementCard";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  engagementCta,
  engagementHeading,
  engagementModels,
} from "@/data/engagement-models";

/** Ocupa o lugar da tabela de preços. Nenhum valor, nenhuma faixa. */
export function Engagement() {
  return (
    <section className="bg-surface py-section-sm @tablet:py-section">
      <Container>
        <div className="flex flex-col gap-12">
          <SectionHeader
            eyebrow={engagementHeading.eyebrow}
            title={engagementHeading.title}
            subtitle={engagementHeading.subtitle}
          />

          <div className="grid gap-gutter @tablet:grid-cols-3">
            {engagementModels.map((model, index) => (
              <EngagementCard key={model.slug} model={model} index={index} />
            ))}
          </div>

          <CtaBlock label={engagementCta.label} href={engagementCta.href} />
        </div>
      </Container>
    </section>
  );
}
