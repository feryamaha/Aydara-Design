"use client";

import { AnimatePresence, motion } from "framer-motion";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { useTabPanel } from "@/hooks/shared/useTabPanel.hook";
import { processHeading, processSteps } from "@/data";

/**
 * O processo em roadmap de cinco etapas, em bloco escuro.
 *
 * Ordem literal do Fernando em 05/08/2026: cartao com aba, no formato de road map, abaixo
 * do cartao dos tipos de projeto, porque o processo e identico para site, landing page,
 * app e dashboard e estava repetido dentro de cada um.
 *
 * O roadmap e a propria barra de abas: as cinco etapas ficam visiveis lado a lado, ligadas
 * pela linha do trilho, e clicar numa delas abre o que sai daquela etapa. Assim a pessoa le
 * o caminho inteiro de uma vez e aprofunda so onde quiser.
 */

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProcessRoadmap() {
  const numbers = processSteps.map((step) => step.number);
  const tabs = useTabPanel(numbers);
  const current =
    processSteps.find((step) => step.number === tabs.active) ?? processSteps[0];

  if (!current) return null;

  return (
    <section className="bg-base px-[5%] py-[100px]">
      <div className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge">
        <RevealGroup className="mb-14 max-w-[52ch]">
          <RevealItem>
            <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
              {processHeading.eyebrow}
            </p>
          </RevealItem>

          <RevealLines
            lines={["O caminho é o mesmo,", "o conteúdo de cada", "etapa é que muda"]}
            className="mb-5 text-[clamp(1.9rem,4.2vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-ink"
          />

          <RevealItem>
            <p className="text-[17px] leading-[1.6] text-ink2">
              {processHeading.subtitle}
            </p>
          </RevealItem>
        </RevealGroup>

        <div className="overflow-hidden rounded-[18px] border border-line bg-black">
          {/* trilho: as cinco etapas visiveis de uma vez, e cada uma e a aba */}
          <div
            role="tablist"
            aria-label="Etapas do processo"
            onKeyDown={tabs.onKeyDown}
            className="grid border-b border-neutral-800 @tablet:grid-cols-5"
          >
            {processSteps.map((step) => {
              const active = tabs.isActive(step.number);
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  id={`etapa-${step.number}`}
                  aria-selected={active}
                  aria-controls={`painel-etapa-${step.number}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => tabs.select(step.number)}
                  className={`group relative border-neutral-800 p-7 text-left transition-colors duration-300 [&:not(:last-child)]:border-b @tablet:[&:not(:last-child)]:border-b-0 @tablet:[&:not(:last-child)]:border-r ${
                    active ? "bg-neutral-900" : "hover:bg-neutral-900/50"
                  }`}
                >
                  <span
                    className={`font-mono text-[13px] transition-colors duration-300 ${
                      active ? "text-primary-300" : "text-neutral-500"
                    }`}
                  >
                    {step.number}
                  </span>

                  <span
                    className={`mt-3 block text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] transition-colors duration-300 ${
                      active ? "text-paper" : "text-neutral-300"
                    }`}
                  >
                    {step.name}
                  </span>

                  <span className="mt-3 block text-[14px] leading-[1.55] text-neutral-400">
                    {step.body}
                  </span>

                  {/* marcador do trilho: acende na etapa ativa */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors duration-300 ${
                      active ? "bg-primary-300" : "bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.number}
              id={`painel-etapa-${current.number}`}
              role="tabpanel"
              aria-labelledby={`etapa-${current.number}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: EASE }}
              className="px-7 py-10"
            >
              <p className="mb-6 font-mono text-[12px] uppercase tracking-[0.1em] text-primary-300">
                O que sai da etapa {current.number}
              </p>

              <ul className="grid list-none gap-6 p-0 @tablet:grid-cols-3">
                {current.outputs.map((output) => (
                  <li key={output} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] bg-primary-300"
                    />
                    <span className="text-[16px] leading-[1.6] text-neutral-200">
                      {output}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
