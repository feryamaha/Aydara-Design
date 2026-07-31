"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { RevealGroup, RevealItem } from "@/components/shared/Reveal";
import { ProjectCard } from "./ProjectCard";
import { projectCategories, projectFilterAllLabel } from "@/data";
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

      <div className="grid gap-5 @mobile:grid-cols-2">
        {visiveis.map((project, index) => (
          <motion.div
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 56, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: (index % 4) * 0.1 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
