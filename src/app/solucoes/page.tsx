import type { Metadata } from "next";
import { CtaBlock } from "@/components/shared/CtaBlock";
import { ServiceBlock } from "@/components/shared/ServiceBlock";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { services, servicesCta, solutionsIndexHeading } from "@/data/services";
import { getSeoByPath } from "@/data/seo";

const seo = getSeoByPath("/solucoes");

export const metadata: Metadata = {
  title: seo?.title ? { absolute: seo.title } : undefined,
  description: seo?.description,
  alternates: { canonical: "/solucoes" },
};

export default function SolutionsPage() {
  return (
    <section className="bg-base py-16 @tablet:py-24">
      <Container>
        <div className="flex flex-col gap-12">
          <SectionHeader
            as="h1"
            eyebrow={solutionsIndexHeading.eyebrow}
            title={solutionsIndexHeading.title}
            subtitle={solutionsIndexHeading.subtitle}
            counter={solutionsIndexHeading.counter}
            size="display"
          />

          <div className="flex flex-col">
            {services.map((service) => (
              <ServiceBlock key={service.slug} service={service} />
            ))}
          </div>

          <CtaBlock label={servicesCta.label} href={servicesCta.href} />
        </div>
      </Container>
    </section>
  );
}
