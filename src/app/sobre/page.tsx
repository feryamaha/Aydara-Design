import type { Metadata } from "next";
import { CtaBlock } from "@/components/shared/CtaBlock";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { aboutBlocks, aboutContent } from "@/data/PageSobre/about";
import { getSeoByPath } from "@/data/seo";

const seo = getSeoByPath("/sobre");

export const metadata: Metadata = {
  title: seo?.title ? { absolute: seo.title } : undefined,
  description: seo?.description,
  alternates: { canonical: "/sobre" },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-base py-16 @tablet:py-24">
        <Container>
          <div className="flex flex-col gap-8">
            {/* <Logo tone="dark" label="" className="h-20 @tablet:h-24" /> */}
            <h1 className="TypographyDisplay">{aboutContent.title}</h1>
            <p className="TypographyLead">{aboutContent.subtitle}</p>
          </div>
        </Container>
      </section>

      <section className="bg-base pb-section-sm @tablet:pb-section">
        <Container>
          <div className="flex flex-col">
            {aboutBlocks.map((block, index) => (
              <article
                key={block.title}
                className="grid gap-6 border-t border-line py-12 @tablet:grid-cols-12 @tablet:gap-6"
              >
                <div className="flex items-baseline gap-4 @tablet:col-span-4">
                  <span className="TypographyIndex">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="TypographyH3">{block.title}</h2>
                </div>
                <div className="@tablet:col-span-8">
                  {block.body.split("\n\n").map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 32)}
                      className="TypographyBody max-w-prose [&+p]:mt-5"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="border-t border-line pt-12">
            <CtaBlock label={aboutContent.cta.label} href={aboutContent.cta.href} />
          </div>
        </Container>
      </section>
    </>
  );
}
