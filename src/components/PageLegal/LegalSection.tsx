import { Container } from "@/components/ui/Container";
import type { LegalPageContent } from "@/types";

export function LegalPage({ content }: { content: LegalPageContent }) {
  return (
    <section className="bg-base py-16 @tablet:py-24">
      <Container>
        <div className="flex max-w-prose flex-col gap-10">
          <header className="flex flex-col gap-4">
            <h1 className="TypographyH1">{content.title}</h1>
            <p className="TypographyMono">Atualizado em {content.updatedAt}</p>
          </header>

          <div className="flex flex-col">
            {content.sections.map((section) => (
              <section
                key={section.heading}
                className="flex flex-col gap-4 border-t border-line py-8"
              >
                <h2 className="TypographyH4">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="TypographyBody">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
