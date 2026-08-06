import { Container } from "@/components/ui/Container";
import { SplashOnHover } from "@/components/shared/SplashOnHover";
import { RevealGroup, RevealItem } from "@/components/shared/Reveal";
import { aboutSections } from "@/data";

export function AboutSections() {
  return (
    <SplashOnHover cor="#12233E" className="block">
      <Container as="section" className="flex flex-col gap-16 pb-[100px]">
        <RevealGroup preset="blur" className="flex flex-col gap-16" stagger={0.12}>
          {aboutSections.map((section, index) => (
            <RevealItem key={section.id} preset="blur">
              <article>
                <h2 className="mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-primary-500">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraph}
                    className={`leading-[1.6] ${
                      index === 0 ? "text-[19px] text-ink" : "text-[17px] text-ink2"
                    } ${paragraphIndex > 0 ? "mt-4" : ""}`}
                  >
                    {paragraph}
                  </p>
                ))}
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </SplashOnHover>
  );
}
