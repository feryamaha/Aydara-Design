import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SplashOnHover } from "@/components/shared/SplashOnHover";
import { RevealGroup, RevealItem } from "@/components/shared/Reveal";
import { legalNav } from "@/data";
import type { LegalPageContent } from "@/types";

interface LegalSectionProps {
  content: LegalPageContent;
  currentHref: string;
}

export function LegalSection({ content, currentHref }: LegalSectionProps) {
  return (
    <SplashOnHover cor="#12233E" className="block">
      <Container as="section" className="pb-[100px] pt-[100px]">
        <nav aria-label="Documentos legais" className="mb-8 flex gap-2">
          {legalNav.map((item) => {
            const isActive = item.href === currentHref;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-pill border px-[18px] py-2.5 text-[14px] font-semibold no-underline transition-colors duration-200 ${
                  isActive
                    ? "border-ink bg-ink text-neutral-50"
                    : "border-line bg-transparent text-ink2 hover:border-primary-500 hover:text-primary-500"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <h1 className="mb-2 text-[clamp(2.4rem,5.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink">
          {content.title}
        </h1>
        <p className="mb-12 font-mono text-[13px] text-ink2">{content.updatedAt}</p>

        <RevealGroup className="flex flex-col gap-8" stagger={0.05}>
          {content.sections.map((section) => (
            <RevealItem key={section.heading}>
              <h2 className="mb-2 text-[16px] font-semibold text-ink">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="text-[15px] leading-[1.6] text-ink2">
                  {paragraph}
                </p>
              ))}
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </SplashOnHover>
  );
}
