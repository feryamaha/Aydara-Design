import { EditorialRow } from "@/components/shared/EditorialRow";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { homeTypesHeading, projectTypes } from "@/data";

/**
 * Lista editorial dos quatro tipos de projeto, full-width e numerada.
 * Nao e grade de cartoes: `claude-design-nova-ui-aydara/Home.dc.html:63-91`.
 *
 * Desde a unificacao de 05/08/2026 a linha aponta para `/projetos#slug`, que abre a pagina
 * unica ja na aba do tipo clicado. A rota /solucoes deixou de existir.
 */

export function Services() {
  return (
    <section className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] pb-[100px] pt-[120px]">
      <RevealGroup>
        <RevealItem className="mb-4">
          <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
            {homeTypesHeading.eyebrow}
          </p>
        </RevealItem>

        <RevealLines
          lines={["Quatro tipos de projeto.", "Um processo", "por trás de todos."]}
          className="mb-16 max-w-[16ch] text-[clamp(2.4rem,5.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink"
        />

        <div className="flex flex-col">
          {projectTypes.map((type) => (
            <RevealItem key={type.slug}>
              <EditorialRow
                number={type.number}
                title={type.title}
                body={type.purpose}
                tags={type.applications.slice(0, 4)}
                href={`/projetos#${type.slug}`}
              />
            </RevealItem>
          ))}
          <div className="border-t border-line" />
        </div>
      </RevealGroup>
    </section>
  );
}
