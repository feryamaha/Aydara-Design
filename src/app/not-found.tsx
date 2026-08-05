"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/scripts/Icon";
import { uiStrings } from "@/data";
import { useMagnetic } from "@/hooks/shared/useMagnetic.hook";

/** Alinhada a direcao nova: indice mono em acento e CTA em pilula. */

export default function NotFound() {
  const magnetic = useMagnetic<HTMLButtonElement>();

  return (
    <section className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] pb-[120px] pt-[120px]">
      <div className="flex max-w-[64ch] flex-col gap-6">
        <span className="font-mono text-[14px] text-primary-500">404</span>
        <h1 className="text-fluid-section font-bold text-ink">
          {uiStrings.notFound.title}
        </h1>
        <p className="text-[18px] leading-[1.5] text-ink2">{uiStrings.notFound.body}</p>

        <div className="mt-2 flex flex-wrap items-center gap-5">
          <Button
            variant="pill"
            size="default"
            href={uiStrings.notFound.primary.href}
            className="px-7 py-4 text-[15px] transition-transform duration-150"
            onMouseMove={magnetic.onMouseMove}
            onMouseLeave={magnetic.onMouseLeave}
          >
            {uiStrings.notFound.primary.label}
            <Icon name="iconArrowRight" size={18} aria-hidden="true" />
          </Button>

          <Link
            href={uiStrings.notFound.secondary.href}
            className="text-[14px] font-medium text-ink2 underline underline-offset-4 transition-colors hover:text-ink"
          >
            {uiStrings.notFound.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
