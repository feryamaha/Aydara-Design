"use client";

import { Container } from "@/components/ui/Container";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { TabbedPanel, type TabbedPanelEntry } from "@/components/shared/TabbedPanel";
import { whyCards, whyHeading } from "@/data";

function entryFromCard(card: (typeof whyCards)[number]): TabbedPanelEntry {
  const partes = card.tag.split("·");
  const label = (partes[1] ?? card.tag).trim();

  return {
    value: card.id,
    label,
    kicker: card.tag,
    title: card.title,
    body: card.body,
  };
}

export function WhyAydara() {
  const entries = whyCards.map(entryFromCard);

  return (
    <section className="bg-surface py-[120px]">
      <Container>
        <div className="grid gap-14 @tablet:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @tablet:gap-20">
          <div>
            <RevealGroup className="mb-6">
              <RevealItem>
                <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
                  {whyHeading.eyebrow}
                </p>
              </RevealItem>
            </RevealGroup>

            <RevealLines
              lines={["Quando a Aydara", "faz sentido"]}
              className="text-[clamp(2.4rem,5.4vw,4rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink"
            />

            <RevealGroup preset="blur" className="mt-8 max-w-[44ch]">
              <RevealItem preset="blur">
                <p className="text-[17px] leading-[1.6] text-ink2">
                  {whyHeading.subtitle}
                </p>
              </RevealItem>
            </RevealGroup>
          </div>

          <RevealGroup preset="scale">
            <RevealItem preset="scale">
              <TabbedPanel entries={entries} label="Motivos para escolher a Aydara" />
            </RevealItem>
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
