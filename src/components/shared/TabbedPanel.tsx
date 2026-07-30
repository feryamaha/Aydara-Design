"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { Tab, Tabs } from "@/components/ui/Tab";
import { useTabPanel } from "@/hooks/shared/useTabPanel.hook";

/**
 * Cartao com abas.
 *
 * Reaproveita `Tabs` e `Tab` de `src/components/ui/Tab.tsx`, copiados do Dashboard
 * DentalUNI, exatamente como `RecordTabs.tsx` faz la: um componente de composicao por
 * cima, sem tocar no componente copiado. O estado e a navegacao por teclado saem de
 * `useTabPanel`.
 *
 * A troca de painel usa `AnimatePresence` com `mode="wait"`, para o conteudo antigo sair
 * antes de o novo entrar, em vez de os dois se sobreporem.
 */

export interface TabbedPanelEntry {
  value: string;
  label: string;
  /** rotulo curto de apoio, exibido acima do titulo no painel */
  kicker?: string;
  title: string;
  body: string;
  /** itens opcionais em lista, no fim do painel */
  items?: readonly string[];
  /** selo de destaque, ex.: "Exclusivo Aydara" */
  badge?: string;
}

interface TabbedPanelProps {
  entries: readonly TabbedPanelEntry[];
  /** rotulo acessivel do conjunto de abas */
  label: string;
  /** conteudo extra renderizado dentro do painel ativo */
  renderExtra?: (entry: TabbedPanelEntry) => ReactNode;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function TabbedPanel({ entries, label, renderExtra }: TabbedPanelProps) {
  const values = entries.map((entry) => entry.value);
  const tabs = useTabPanel(values);
  const current = entries.find((entry) => entry.value === tabs.active) ?? entries[0];

  if (!current) return null;

  return (
    <div className="overflow-hidden rounded-card border border-line bg-neutral-25">
      <div className="px-7 pt-6">
        {/*
          `Tabs` do DentalUNI desestrutura `className` e nao o aplica, entao passar classe
          aqui nao teria efeito. O componente copiado fica intocado: ele ja usa
          `border-stroke-100`, que a camada de compatibilidade do config mapeia para
          `line`. Os atributos de ARIA e o handler passam normalmente por `...props`.
        */}
        <Tabs role="tablist" aria-label={label} onKeyDown={tabs.onKeyDown}>
          {entries.map((entry) => {
            const active = tabs.isActive(entry.value);
            return (
              <Tab
                key={entry.value}
                role="tab"
                id={`aba-${entry.value}`}
                aria-selected={active}
                aria-controls={`painel-${entry.value}`}
                tabIndex={active ? 0 : -1}
                isActive={active}
                onClick={() => tabs.select(entry.value)}
                className="pb-4 text-[15px] font-semibold tracking-[-0.01em]"
              >
                {entry.label}
              </Tab>
            );
          })}
        </Tabs>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.value}
          id={`painel-${current.value}`}
          role="tabpanel"
          aria-labelledby={`aba-${current.value}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="flex flex-col gap-4 px-7 pb-9 pt-8"
        >
          {current.kicker ? (
            <span className="font-mono text-[12px] tracking-[0.08em] text-primary-600">
              {current.kicker}
            </span>
          ) : null}

          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-ink">
              {current.title}
            </h3>
            {current.badge ? (
              <span className="rounded-[20px] border border-accent2-200 bg-accent2-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-accent2-500">
                {current.badge}
              </span>
            ) : null}
          </div>

          <p className="max-w-[62ch] text-[16px] leading-[1.6] text-ink2">
            {current.body}
          </p>

          {current.items && current.items.length > 0 ? (
            <ul className="mt-2 flex list-none flex-col gap-2.5 p-0">
              {current.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] bg-primary-600"
                  />
                  <span className="text-[15px] leading-[1.5] text-ink2">{item}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {renderExtra ? renderExtra(current) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
