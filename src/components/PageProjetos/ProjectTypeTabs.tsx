"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Tab, Tabs } from "@/components/ui/Tab";
import { TagList } from "@/components/shared/TagList";
import { useTabPanel } from "@/hooks/shared/useTabPanel.hook";
import { projectDetailLabels, projectTabsLabel } from "@/data";
import type { ProjectCategory, SafeProjectType } from "@/types";

/**
 * Os quatro tipos de projeto num unico cartao com abas.
 *
 * Ordem literal do Fernando em 05/08/2026: uma pagina so de projetos, com cartao de abas,
 * e ao clicar na aba aparecem o que e, para que serve, quando ter e para que ter daquele
 * tipo. O processo e os entregaveis nao entram aqui: sao identicos nos quatro e vivem em
 * secao propria da pagina.
 *
 * A aba ativa e refletida no hash da URL (`/projetos#dashboards`), o que mantem o rodape
 * e qualquer link externo capazes de abrir a pagina ja no tipo certo. `replaceState` no
 * lugar de `location.hash` para nao empurrar entrada no historico nem provocar rolagem.
 *
 * Reaproveita `Tabs`/`Tab` de `src/components/ui/Tab.tsx`, copiados do Dashboard DentalUNI,
 * sem tocar nos arquivos copiados.
 */

interface ProjectTypeTabsProps {
  types: readonly SafeProjectType[];
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const COLUMN_HEADING =
  "mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-primary-600";

export function ProjectTypeTabs({ types }: ProjectTypeTabsProps) {
  const slugs = types.map((type) => type.slug);
  const tabs = useTabPanel<ProjectCategory>(slugs);
  const current = types.find((type) => type.slug === tabs.active) ?? types[0];

  /*
    Abre no tipo pedido pelo hash, quando ele nomeia um tipo que existe. A leitura fica no
    efeito, e nao no render: `window` nao existe no servidor, e ler o hash durante o render
    produziria marcacao diferente da do servidor na hidratacao.

    `tabs.select` vem de `useCallback([])`, entao e estavel, e `types` e a lista canonica:
    as duas dependencias nao mudam em uso normal, e o efeito roda uma vez na pratica.
  */
  useEffect(() => {
    const fromHash = window.location.hash.replace("#", "");
    const pedido = types.find((type) => type.slug === fromHash);
    if (pedido) tabs.select(pedido.slug);
  }, [types, tabs.select]);

  if (!current) return null;

  const selecionar = (slug: ProjectCategory) => {
    tabs.select(slug);
    window.history.replaceState(null, "", `#${slug}`);
  };

  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-neutral-25">
      {/* a barra de abas rola na horizontal no mobile, sem quebrar em duas linhas */}
      <div className="overflow-x-auto px-7 pt-6 scrollbar-none">
        <Tabs role="tablist" aria-label={projectTabsLabel} onKeyDown={tabs.onKeyDown}>
          {types.map((type) => {
            const active = tabs.isActive(type.slug);
            return (
              <Tab
                key={type.slug}
                role="tab"
                id={`aba-${type.slug}`}
                aria-selected={active}
                aria-controls={`painel-${type.slug}`}
                tabIndex={active ? 0 : -1}
                isActive={active}
                onClick={() => selecionar(type.slug)}
                className="whitespace-nowrap pb-4 text-[15px] font-semibold tracking-[-0.01em]"
              >
                {type.shortTitle}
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
          className="px-7 pb-12 pt-8"
        >
          <div className="grid gap-10 @tablet:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] @tablet:gap-14">
            <div>
              <span className="font-mono text-[13px] text-primary-600">
                ({current.number})
              </span>

              <h2 className="mt-3 max-w-[20ch] text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">
                {current.title}
              </h2>

              <p className="mt-5 max-w-[46ch] text-[clamp(1.05rem,2vw,1.3rem)] leading-[1.45] text-ink2">
                {current.summary}
              </p>

              <p className="mt-6 text-[13px] text-ink2">
                {current.disciplines.join(", ")}
              </p>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-line">
              <Image
                src={current.cover}
                alt=""
                fill
                sizes="(min-width: 999px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* O QUE E */}
          <div className="mt-12 border-t border-line pt-10">
            <h3 className={COLUMN_HEADING}>{projectDetailLabels.whatItIs}</h3>
            <div className="flex max-w-[68ch] flex-col gap-4">
              {current.whatItIs.map((paragrafo) => (
                <p key={paragrafo} className="text-[17px] leading-[1.7] text-ink2">
                  {paragrafo}
                </p>
              ))}
            </div>
          </div>

          {/* PARA QUE SERVE */}
          <div className="mt-10 border-t border-line pt-10">
            <h3 className={COLUMN_HEADING}>{projectDetailLabels.purpose}</h3>
            <p className="max-w-[56ch] text-[clamp(1.1rem,2.1vw,1.4rem)] font-medium leading-[1.4] tracking-[-0.02em] text-ink">
              {current.purpose}
            </p>
          </div>

          {/* QUANDO TER + PARA QUE TER */}
          <div className="mt-10 grid gap-10 border-t border-line pt-10 @tablet:grid-cols-2 @tablet:gap-14">
            <div>
              <h3 className={COLUMN_HEADING}>{projectDetailLabels.signals}</h3>
              <ul className="flex list-none flex-col gap-3 p-0">
                {current.signals.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] bg-primary-600"
                    />
                    <span className="text-[16px] leading-[1.6] text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-10">
              <div>
                <h3 className={COLUMN_HEADING}>{projectDetailLabels.applications}</h3>
                <TagList items={current.applications} />
              </div>

              <div>
                <h3 className={COLUMN_HEADING}>{projectDetailLabels.notIncluded}</h3>
                <ul className="flex list-none flex-col gap-2.5 p-0">
                  {current.notIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[10px] h-px w-[10px] shrink-0 bg-ink2"
                      />
                      <span className="text-[15px] leading-[1.55] text-ink2">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
