import { ProjectCard } from "@/components/PageProjetos/ProjectCard";
import { Reveal } from "@/components/shared/Reveal";
import type { SafeProject } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectGridProps {
  projects: readonly SafeProject[];
  className?: string;
  tone?: "light" | "dark";
}

export function ProjectGrid({ projects, className, tone = "light" }: ProjectGridProps) {
  return (
    <div
      className={cn("grid gap-gutter @mobile:grid-cols-2 @tablet:grid-cols-3", className)}
    >
      {projects.map((project, indice) => (
        <Reveal key={project.slug} offset={20} delay={indice * 70} className="relative">
          <ProjectCard project={project} tone={tone} className="h-full" />
        </Reveal>
      ))}
    </div>
  );
}
