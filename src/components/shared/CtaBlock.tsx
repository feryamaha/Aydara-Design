"use client";

import { Container } from "@/components/ui/Container";
import { SplashOnHover } from "@/components/shared/SplashOnHover";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/scripts/Icon";
import { RevealLines } from "@/components/shared/Reveal";
import { useMagnetic } from "@/hooks/shared/useMagnetic.hook";
import type { CtaLink, SectionHeading } from "@/types";

interface CtaBlockProps {
  heading: SectionHeading;
  cta: CtaLink;
  size?: "lg" | "md";
  className?: string;
}

export function CtaBlock({ heading, cta, size = "lg", className = "" }: CtaBlockProps) {
  const magnetic = useMagnetic<HTMLButtonElement>();
  const isLarge = size === "lg";

  const linhasTitulo = isLarge
    ? heading.title.split(" ").reduce<string[]>((linhas, palavra) => {
        const ultima = linhas[linhas.length - 1];
        if (ultima && ultima.split(" ").length < 3) {
          linhas[linhas.length - 1] = `${ultima} ${palavra}`;
        } else {
          linhas.push(palavra);
        }
        return linhas;
      }, [])
    : [heading.title];

  return (
    <Container
      className={`overflow-hidden rounded-card bg-ink ${
        isLarge ? "py-[72px]" : "py-12"
      } ${className}`}
    >
      <SplashOnHover
        className={`relative flex flex-col items-start ${isLarge ? "gap-9" : "gap-6"}`}
      >
        <div className="flex max-w-[640px] flex-col gap-4">
          {heading.eyebrow ? (
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-primary-300">
              {heading.eyebrow}
            </p>
          ) : null}

          <RevealLines
            lines={linhasTitulo}
            className={`${
              isLarge ? "text-fluid-cta" : "text-fluid-cta-sm"
            } font-semibold text-neutral-50`}
          />

          {heading.subtitle ? (
            <p className="text-[18px] leading-[1.5] text-neutral-50/65">
              {heading.subtitle}
            </p>
          ) : null}
        </div>

        <Button
          variant="pill-invert"
          size="default"
          href={cta.href}
          className={
            isLarge
              ? "px-7 py-4 text-[16px] transition-transform duration-150"
              : "px-6 py-3.5 text-[15px] transition-transform duration-150"
          }
          onMouseMove={magnetic.onMouseMove}
          onMouseLeave={magnetic.onMouseLeave}
        >
          {cta.label}
          <Icon name="iconArrowRight" size={18} aria-hidden="true" />
        </Button>
      </SplashOnHover>
    </Container>
  );
}
