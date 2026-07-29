import type { Metadata } from "next";
import { ContactChannels } from "@/components/PageContato/ContactChannels";
import { LongForm } from "@/components/forms/LongForm";
import { Container } from "@/components/ui/Container";
import { contactPageContent } from "@/data/PageContato/contact-form";
import { getSeoByPath } from "@/data/seo";

const seo = getSeoByPath("/contato");

export const metadata: Metadata = {
  title: seo?.title ? { absolute: seo.title } : undefined,
  description: seo?.description,
  alternates: { canonical: "/contato" },
};

export default function ContactPage() {
  return (
    <section className="bg-base py-16 @tablet:py-24">
      <Container>
        <div className="flex flex-col gap-14">
          <header className="flex flex-col gap-5">
            <h1 className="TypographyH1 max-w-[16ch]">{contactPageContent.title}</h1>
            <p className="TypographyLead max-w-measure">{contactPageContent.subtitle}</p>
          </header>

          <div className="grid gap-12 @tablet:grid-cols-12 @tablet:gap-10">
            <div className="@tablet:col-span-7">
              <LongForm />
            </div>
            <div className="@tablet:col-span-5">
              <ContactChannels />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
