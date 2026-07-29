import { ServiceBlock } from "@/components/shared/ServiceBlock";
import { CtaBlock } from "@/components/shared/CtaBlock";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { services, servicesCta, servicesHeading } from "@/data/services";

export function Services() {
  return (
    <section className="bg-surface py-section-sm @tablet:py-section">
      <Container>
        <div className="flex flex-col gap-12">
          <SectionHeader
            eyebrow={servicesHeading.eyebrow}
            title={servicesHeading.title}
            counter={servicesHeading.counter}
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
