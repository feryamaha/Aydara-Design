import type { Metadata } from "next";
import { ProjectGrid } from "@/components/PageProjetos/ProjectGrid";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { getSeoByPath, projects, projectsHeading } from "@/data";
import { resolveProjectList } from "@/lib/project-disclosure";

const seo = getSeoByPath("/projetos");

export const metadata: Metadata = {
  // `absolute` evita o sufixo duplo: os titulos de `seo.ts` ja terminam em
  // "| Aydara", e o template do layout raiz acrescentaria outro.
  title: { absolute: seo?.title ?? "" },
  description: seo?.description,
  alternates: { canonical: "/projetos" },
};

/**
 * Medidas do cabecalho: `claude-design-nova-ui-aydara/Projetos.dc.html:20-24`.
 * A lista passa pela trava de sigilo antes de chegar a UI.
 */

export default function ProjetosPage() {
  const safeProjects = resolveProjectList(projects);

  return (
    <>
      <section className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] pb-6 pt-[100px]">
        <RevealGroup className="mb-5">
          <RevealItem>
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
              {projectsHeading.eyebrow}
            </p>
          </RevealItem>
        </RevealGroup>

        <RevealLines
          as="h1"
          lines={["Projetos"]}
          className="mb-8 text-fluid-display font-semibold text-ink"
        />

        <RevealGroup preset="blur">
          <RevealItem preset="blur">
            <p className="max-w-[62ch] text-[18px] leading-[1.6] text-ink2">
              {projectsHeading.subtitle}
            </p>
          </RevealItem>
        </RevealGroup>
      </section>

      <ProjectGrid projects={safeProjects} />
    </>
  );
}
