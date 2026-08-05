"use client";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/scripts/Icon";
import { RevealLines } from "@/components/shared/Reveal";
import { useMagnetic } from "@/hooks/shared/useMagnetic.hook";
import type { CtaLink, SectionHeading } from "@/types";

/**
 * Bloco escuro de chamada, o contraste invertido do resto do site.
 * `size="lg"` e o da Home (`Home.dc.html:203-213`), `size="md"` e o de /projetos e
 * /sobre (`Solucoes.dc.html:83-86`, `Sobre.dc.html:49-53`; a rota /solucoes foi unificada
 * em /projetos em 05/08/2026, o prototipo de origem continua sendo aquele).
 *
 * O CTA usa a variante `pill-invert` de `Button.tsx` e recebe os handlers magneticos,
 * que escrevem `transform` no proprio no. Como a variante nao usa auto-icone, sobrepor
 * `onMouseLeave` do `useButton` nao tem efeito colateral.
 */

interface CtaBlockProps {
  heading: SectionHeading;
  cta: CtaLink;
  size?: "lg" | "md";
  className?: string;
}

/**
 * O titulo e sempre `h2`: o bloco aparece uma vez por pagina, sempre abaixo do `h1`.
 * O nivel deixou de ser configuravel quando a revelacao por mascara entrou, porque
 * `RevealLines` monta a tag por conta propria.
 */
export function CtaBlock({ heading, cta, size = "lg", className = "" }: CtaBlockProps) {
  const magnetic = useMagnetic<HTMLButtonElement>();
  const isLarge = size === "lg";
  // quebra o titulo em linhas de ate 3 palavras, para a revelacao por mascara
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
    <div
      className={`mx-auto flex max-w-containerLarge @UltraWide:max-w-containerXLarge flex-col items-start rounded-card bg-ink px-[5%] ${
        isLarge ? "gap-9 py-[72px]" : "gap-6 py-12"
      } ${className}`}
    >
      <div className="flex max-w-[640px] flex-col gap-4">
        {heading.eyebrow ? (
          <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-neutral-50/50">
            {heading.eyebrow}
          </p>
        ) : null}

        {/* titulo entra por mascara, linha a linha */}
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
    </div>
  );
}
