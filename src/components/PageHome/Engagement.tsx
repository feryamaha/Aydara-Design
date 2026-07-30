"use client";

import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { TabbedPanel, type TabbedPanelEntry } from "@/components/shared/TabbedPanel";
import { engagementExclusiveLabel, engagementHeading, engagementModels } from "@/data";

/**
 * Os tres modelos de contratacao passam a viver num cartao com abas, mesma ordem do
 * Fernando em 30/07/2026 aplicada a WhyAydara, reaproveitando `Tabs`/`Tab` do Dashboard
 * DentalUNI atraves de `TabbedPanel`.
 *
 * O selo "Exclusivo Aydara" segue no modelo de extensao de time, agora dentro do painel,
 * ao lado do titulo, em vez de flutuar no canto do cartao.
 *
 * Esta secao ocupa o lugar da tabela de precos (AGENTS.md invariantes 6 e 7).
 */

export function Engagement() {
  const entries: readonly TabbedPanelEntry[] = engagementModels.map((model) => ({
    value: model.slug,
    label: model.name,
    title: model.name,
    body: model.description,
    ...(model.exclusive ? { badge: engagementExclusiveLabel } : {}),
  }));

  return (
    <section className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] py-[120px]">
      <div className="grid gap-14 @tablet:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @tablet:gap-20">
        <div>
          <RevealGroup className="mb-6">
            <RevealItem>
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
                {engagementHeading.eyebrow}
              </p>
            </RevealItem>
          </RevealGroup>

          <RevealLines
            lines={["Método claro,", "adaptado ao", "seu contexto"]}
            className="text-[clamp(2.4rem,5.4vw,4rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink"
          />

          <RevealGroup preset="blur" className="mt-8 max-w-[44ch]">
            <RevealItem preset="blur">
              <p className="text-[17px] leading-[1.6] text-ink2">
                {engagementHeading.subtitle}
              </p>
            </RevealItem>
          </RevealGroup>
        </div>

        <RevealGroup preset="scale">
          <RevealItem preset="scale">
            <TabbedPanel entries={entries} label="Modelos de contratação" />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
