"use client";

import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { TabbedPanel, type TabbedPanelEntry } from "@/components/shared/TabbedPanel";
import { whyCards, whyHeading } from "@/data";

/**
 * Os tres motivos passam a viver num cartao com abas, por ordem do Fernando em
 * 30/07/2026, reaproveitando `Tabs`/`Tab` do Dashboard DentalUNI atraves de `TabbedPanel`.
 *
 * O ganho sobre as tres colunas anteriores: a pessoa le um motivo por vez, com o texto em
 * corpo maior, em vez de varrer tres blocos curtos em paralelo. E o mesmo movimento da
 * secao "Tempo, Custo, Entrega" do `insany.com.br`, que separa o rotulo curto do
 * conteudo.
 *
 * A etiqueta de cada aba sai de `card.tag` ("Na pratica · Tempo"), reduzida ao termo
 * final, que e o que distingue as tres.
 */

function entryFromCard(card: (typeof whyCards)[number]): TabbedPanelEntry {
  // "Na pratica · Tempo" -> rotulo "Tempo", mantendo o prefixo como kicker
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
    <section className="bg-surface px-[5%] py-[120px]">
      <div className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge">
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
      </div>
    </section>
  );
}
