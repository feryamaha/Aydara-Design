import Link from "next/link";
import { CheckList } from "@/components/shared/CheckList";
import { CtaBlock } from "@/components/shared/CtaBlock";
import { RevealGroup, RevealItem } from "@/components/shared/Reveal";
import { TagList } from "@/components/shared/TagList";
import { Icon } from "@/scripts/Icon";
import { solutionDetailLabels, solutionsCta } from "@/data";
import type { Service } from "@/types";

/**
 * Detalhe de uma frente.
 * Medidas de `claude-design-nova-ui-aydara/Solucoes.dc.html:44-88`.
 *
 * O prototipo mostra tres blocos (Aplicacoes, O que esta incluso, Sinais). O quarto,
 * "O que nao entra", entra porque a propria copy do indice
 * (`Solucoes.dc.html:22`) promete "o que entra, o que nao entra e os sinais": sem ele a
 * pagina contradiz o que a pagina anterior anuncia. Decisao registrada como R-C7 da
 * SPEC_002, sinalizada ao Fernando.
 */

interface SolutionDetailProps {
  service: Service;
}

export function SolutionDetail({ service }: SolutionDetailProps) {
  return (
    <section className="mx-auto max-w-[1200px] @UltraWide:max-w-[1400px] px-[5%] pb-[120px] pt-[100px]">
      <Link
        href="/solucoes"
        className="mb-10 inline-flex items-center gap-2 text-[14px] font-medium text-ink2 no-underline transition-colors hover:text-ink"
      >
        <Icon name="iconChevronLeft" size={16} aria-hidden="true" />
        {solutionDetailLabels.back}
      </Link>

      <p className="mb-3 font-mono text-[13px] text-primary-500">({service.number})</p>
      <h1 className="mb-6 max-w-[16ch] text-[clamp(2.4rem,5.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink">
        {service.title}
      </h1>
      <p className="mb-14 max-w-[64ch] text-[18px] leading-[1.55] text-ink2">
        {service.intro}
      </p>

      <RevealGroup
        preset="blur"
        className="grid gap-12 @mobile:grid-cols-2"
        stagger={0.1}
      >
        <RevealItem preset="blur">
          <h2 className="mb-5 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
            {solutionDetailLabels.applications}
          </h2>
          <TagList items={service.applications} size="md" />
        </RevealItem>

        <RevealItem preset="blur">
          <h2 className="mb-5 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
            {solutionDetailLabels.included}
          </h2>
          <CheckList items={service.detail.included} />
        </RevealItem>

        <RevealItem preset="blur">
          <h2 className="mb-5 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
            {solutionDetailLabels.notIncluded}
          </h2>
          <div className="flex flex-col">
            {service.detail.notIncluded.map((item) => (
              <div key={item} className="border-t border-line py-3">
                <p className="text-[15px] leading-[1.5] text-ink2">{item}</p>
              </div>
            ))}
            <div className="border-t border-line" />
          </div>
        </RevealItem>

        <RevealItem preset="blur">
          <h2 className="mb-5 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
            {solutionDetailLabels.signals}
          </h2>
          <div className="flex flex-col">
            {service.detail.signals.map((item) => (
              <div key={item} className="border-t border-line py-3">
                <p className="text-[15px] leading-[1.5] text-ink2">{item}</p>
              </div>
            ))}
            <div className="border-t border-line" />
          </div>
        </RevealItem>
      </RevealGroup>

      <CtaBlock
        className="mt-16"
        size="md"
        heading={{ title: solutionsCta.title }}
        cta={{ label: solutionsCta.label, href: solutionsCta.href }}
      />
    </section>
  );
}
