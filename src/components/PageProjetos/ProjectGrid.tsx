"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { RevealGroup, RevealItem } from "@/components/shared/Reveal";
import { ProjectVisual } from "./ProjectVisual";
import { Icon } from "@/scripts/Icon";
import { projectCategories, projectCategoryLabel, projectFilterAllLabel } from "@/data";
import type { ProjectCategory, SafeProject } from "@/types";

/**
 * Grade de projetos no layout medido em `insany.com.br/projetos` em 30/07/2026:
 * cartoes grandes em duas colunas, raio de 18px, area visual dominante e, no rodape do
 * cartao, apenas nome, categoria e ano.
 *
 * O filtro por categoria substitui a antiga classificacao por setor do cliente. As
 * categorias sao agnosticas: site e site, dashboard e dashboard, independente do nicho.
 *
 * Recebe `SafeProject`, nunca `Project`: o tipo seguro nao declara `clientName` nem
 * `clientLogo`, logo vazamento de marca de cliente vira erro de compilacao
 * (AGENTS.md invariante 12).
 */

interface ProjectGridProps {
  projects: readonly SafeProject[];
}

type Filtro = ProjectCategory | "todos";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [filtro, setFiltro] = useState<Filtro>("todos");

  // so entram no filtro as categorias que realmente tem projeto publicado:
  // filtro que devolve lista vazia e funcionalidade quebrada, nao feature
  const categoriasComProjeto = useMemo(() => {
    const presentes = new Set(projects.map((project) => project.category));
    return projectCategories.filter((categoria) => presentes.has(categoria.slug));
  }, [projects]);

  const visiveis = useMemo(
    () =>
      filtro === "todos"
        ? projects
        : projects.filter((project) => project.category === filtro),
    [projects, filtro]
  );

  const chipClass = (ativo: boolean) =>
    `rounded-pill border px-4 py-2 text-[14px] font-medium transition-colors duration-200 ${
      ativo
        ? "border-ink bg-ink text-paper"
        : "border-line bg-transparent text-ink2 hover:border-ink hover:text-ink"
    }`;

  return (
    <section className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] pb-[120px]">
      <RevealGroup className="mb-12 flex flex-wrap gap-2.5" stagger={0.04}>
        <RevealItem>
          <button
            type="button"
            onClick={() => setFiltro("todos")}
            aria-pressed={filtro === "todos"}
            className={chipClass(filtro === "todos")}
          >
            {projectFilterAllLabel}
          </button>
        </RevealItem>

        {categoriasComProjeto.map((categoria) => (
          <RevealItem key={categoria.slug}>
            <button
              type="button"
              onClick={() => setFiltro(categoria.slug)}
              aria-pressed={filtro === categoria.slug}
              className={chipClass(filtro === categoria.slug)}
            >
              {categoria.label}
            </button>
          </RevealItem>
        ))}
      </RevealGroup>

      <div className="grid gap-6 @mobile:grid-cols-2">
        {visiveis.map((project, index) => (
          <motion.div
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: (index % 4) * 0.07 }}
          >
            <Link
              href={`/projetos/${project.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-neutral-25 no-underline transition-[border-color,transform,box-shadow] duration-[350ms] ease-editorial hover:-translate-y-1 hover:border-primary-400 hover:shadow-lift"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <ProjectVisual
                  slug={project.slug}
                  category={project.category}
                  className="h-full w-full transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex items-end justify-between gap-6 p-7">
                <div className="flex flex-col gap-2">
                  <h2 className="text-[clamp(1.15rem,1.8vw,1.5rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-ink">
                    {project.title}
                  </h2>
                  <p className="font-mono text-[12px] text-ink2">
                    {projectCategoryLabel[project.category]} · {project.year}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink2 transition-[background-color,border-color,color,transform] duration-300 ease-editorial group-hover:-translate-y-[3px] group-hover:translate-x-[3px] group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
                >
                  <Icon name="iconArrowUpRight" size={16} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
