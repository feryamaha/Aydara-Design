import Link from "next/link";
import { CheckList } from "@/components/shared/CheckList";
import { TagList } from "@/components/shared/TagList";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { ProjectVisual } from "./ProjectVisual";
import { Icon } from "@/scripts/Icon";
import { projectCategoryLabel, projectDetailLabels } from "@/data";
import type { SafeProject } from "@/types";

/**
 * Detalhe de projeto, agnostico de setor e de stack.
 *
 * O antigo bloco "Stack" listava tecnologia item a item e foi substituido por
 * "Competencias aplicadas", que diz o que a Aydara sabe fazer sem prender o estudio a uma
 * linguagem. Quem escolhe a tecnologia e o cliente.
 *
 * Recebe `SafeProject`, produzido por `resolveProjectDisclosure`. Nenhum campo de marca
 * de cliente existe neste tipo, por construcao (AGENTS.md invariante 12).
 */

interface ProjectDetailProps {
  project: SafeProject;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const meta = [
    projectCategoryLabel[project.category],
    project.deliveryType,
    String(project.year),
  ];

  return (
    <article className="mx-auto max-w-[1000px] px-[5%] pb-[120px] pt-[100px]">
      <Link
        href="/projetos"
        className="group mb-10 inline-flex items-center gap-2 text-[14px] font-medium text-ink2 no-underline transition-colors hover:text-ink"
      >
        <Icon
          name="iconChevronLeft"
          size={16}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:-translate-x-1"
        />
        {projectDetailLabels.back}
      </Link>

      <RevealGroup className="mb-5 flex flex-wrap gap-2.5" stagger={0.05}>
        {meta.map((item) => (
          <RevealItem key={item}>
            <span className="rounded-chip border border-line px-3 py-[5px] text-[13px] text-ink2">
              {item}
            </span>
          </RevealItem>
        ))}
      </RevealGroup>

      <RevealLines
        as="h1"
        lines={[project.title]}
        className="mb-10 max-w-[20ch] text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink"
      />

      <RevealGroup preset="scale" className="mb-14">
        <RevealItem preset="scale">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[18px] border border-line">
            <ProjectVisual
              slug={project.slug}
              category={project.category}
              className="h-full w-full"
            />
          </div>
        </RevealItem>
      </RevealGroup>

      <RevealGroup preset="blur" className="mb-14 grid gap-10 md:grid-cols-2">
        <RevealItem preset="blur">
          <h2 className="mb-3 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
            {projectDetailLabels.challenge}
          </h2>
          <p className="text-[16px] leading-[1.65] text-ink">{project.challenge}</p>
        </RevealItem>
        <RevealItem preset="blur">
          <h2 className="mb-3 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
            {projectDetailLabels.solution}
          </h2>
          <p className="text-[16px] leading-[1.65] text-ink">{project.solution}</p>
        </RevealItem>
      </RevealGroup>

      <RevealGroup>
        <RevealItem>
          <h2 className="mb-5 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
            {projectDetailLabels.delivery}
          </h2>
          <CheckList items={project.delivery} className="mb-14" />
        </RevealItem>

        <RevealItem>
          <h2 className="mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
            {projectDetailLabels.capabilities}
          </h2>
          <TagList items={project.capabilities} />
        </RevealItem>
      </RevealGroup>
    </article>
  );
}
