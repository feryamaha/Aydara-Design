import Link from "next/link";
import { ProjectMockup } from "@/components/PageProjetos/ProjectMockup";
import type { SafeProject } from "@/types";
import { Icon } from "@/scripts/Icon";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  /** Só aceita a projeção segura. A trava de sigilo vira erro de compilação. */
  project: SafeProject;
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Card mídia-first: mockup genérico no topo, etiqueta monoespaçada, título e
 * tipo de entrega. O mockup é esquemático e não representa a interface real de
 * nenhum cliente, por isso não depende de autorização.
 */
export function ProjectCard({ project, className, tone = "light" }: ProjectCardProps) {
  const dark = tone === "dark";

  return (
    <article
      className={cn(
        "group relative flex flex-col gap-6 overflow-hidden rounded-card border p-6 transition-colors duration-300 ease-editorial",
        dark
          ? "border-neutral-800 bg-neutral-900 text-neutral-50 hover:border-neutral-600"
          : "border-line bg-neutral-25 text-ink hover:border-neutral-400",
        className
      )}
    >
      <ProjectMockup
        front={project.front}
        className={dark ? "text-neutral-200" : "text-ink"}
      />

      <div className="flex flex-wrap items-center gap-2">
        <span
          className={cn(
            "rounded-pill border px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.08em]",
            dark ? "border-neutral-700 text-neutral-300" : "border-line text-ink2"
          )}
        >
          {project.deliveryType}
        </span>
        <span
          className={cn(
            "font-mono text-[0.6875rem] tracking-[0.08em]",
            dark ? "text-neutral-500" : "text-neutral-500"
          )}
        >
          /{project.year}
        </span>
      </div>

      {/* 18px / 600 / -0.04em: métrica medida no espelho visual */}
      <h3
        className={cn(
          "text-lg font-semibold leading-[120%] tracking-[-0.04em]",
          dark ? "text-neutral-50" : "text-ink"
        )}
      >
        <Link href={`/projetos/${project.slug}`}>
          <span className="absolute inset-0" aria-hidden="true" />
          {project.title}
        </Link>
      </h3>

      <div
        className={cn(
          "mt-auto flex items-end justify-between gap-4 border-t pt-5",
          dark ? "border-neutral-800" : "border-line"
        )}
      >
        <span
          className={cn("text-sm font-medium", dark ? "text-neutral-400" : "text-ink2")}
        >
          {project.sector}
        </span>
        <Icon
          name="iconArrowUpRight"
          className={cn(
            "transition-transform duration-300 ease-editorial group-hover:-translate-y-1 group-hover:translate-x-1",
            dark ? "text-neutral-300" : "text-ink2"
          )}
        />
      </div>
    </article>
  );
}
