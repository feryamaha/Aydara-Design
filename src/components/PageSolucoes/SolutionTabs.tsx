"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Tab, Tabs } from "@/components/ui/Tab";
import { TagList } from "@/components/shared/TagList";
import { Icon } from "@/scripts/Icon";
import { useTabPanel } from "@/hooks/shared/useTabPanel.hook";
import { solutionDetailLabels, solutionIndexIntro } from "@/data";
import type { Service, ServiceFront } from "@/types";

/**
 * As quatro frentes num unico cartao com abas.
 *
 * Ordem literal do Fernando em 30/07/2026: minificar o conteudo da pagina e deixar mais
 * dinamico. Antes, a pagina empilhava as quatro frentes em linhas editoriais e obrigava a
 * ir ate a rota de detalhe para ver qualquer coisa. Agora a pessoa compara as quatro sem
 * sair do lugar, e a rota de detalhe continua existindo para quem quiser o texto inteiro.
 *
 * Reaproveita `Tabs`/`Tab` de `src/components/ui/Tab.tsx`, copiados do Dashboard
 * DentalUNI, sem tocar nos arquivos copiados. A orquestracao e a navegacao por teclado
 * saem de `useTabPanel`.
 */

interface SolutionTabsProps {
  services: readonly Service[];
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SolutionTabs({ services }: SolutionTabsProps) {
  const slugs = services.map((service) => service.slug);
  const tabs = useTabPanel<ServiceFront>(slugs);
  const current = services.find((service) => service.slug === tabs.active) ?? services[0];

  if (!current) return null;

  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-neutral-25">
      {/* a barra de abas rola na horizontal no mobile, sem quebrar em duas linhas */}
      <div className="overflow-x-auto px-7 pt-6 scrollbar-none">
        <Tabs role="tablist" aria-label="Frentes de trabalho" onKeyDown={tabs.onKeyDown}>
          {services.map((service) => {
            const active = tabs.isActive(service.slug);
            return (
              <Tab
                key={service.slug}
                role="tab"
                id={`aba-${service.slug}`}
                aria-selected={active}
                aria-controls={`painel-${service.slug}`}
                tabIndex={active ? 0 : -1}
                isActive={active}
                onClick={() => tabs.select(service.slug)}
                className="whitespace-nowrap pb-4 text-[15px] font-semibold tracking-[-0.01em]"
              >
                {service.shortTitle}
              </Tab>
            );
          })}
        </Tabs>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.slug}
          id={`painel-${current.slug}`}
          role="tabpanel"
          aria-labelledby={`aba-${current.slug}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="px-7 pb-10 pt-8"
        >
          <span className="font-mono text-[13px] text-primary-600">
            ({current.number})
          </span>

          <h2 className="mt-3 max-w-[20ch] text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
            {current.title}
          </h2>

          <p className="mt-5 max-w-[64ch] text-[17px] leading-[1.6] text-ink2">
            {solutionIndexIntro[current.slug]}
          </p>

          <div className="mt-10 grid gap-10 @mobile:grid-cols-2">
            <div>
              <h3 className="mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
                {solutionDetailLabels.applications}
              </h3>
              <TagList items={current.applications} />
            </div>

            <div>
              <h3 className="mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
                {solutionDetailLabels.included}
              </h3>
              <ul className="flex list-none flex-col gap-3 p-0">
                {current.detail.included.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] bg-primary-600"
                    />
                    <span className="text-[15px] leading-[1.5] text-ink2">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            href={`/solucoes/${current.slug}`}
            className="group mt-10 inline-flex items-center gap-2 text-[15px] font-semibold text-ink no-underline transition-colors duration-200 hover:text-primary-600"
          >
            Ver a frente completa
            <Icon
              name="iconArrowUpRight"
              size={16}
              aria-hidden="true"
              className="transition-transform duration-[250ms] ease-editorial group-hover:-translate-y-[3px] group-hover:translate-x-[3px]"
            />
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
