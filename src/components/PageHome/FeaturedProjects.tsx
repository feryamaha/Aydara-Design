import Link from "next/link";
import { ProjectGrid } from "@/components/PageProjetos/ProjectGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  featuredProjectSlugs,
  projects,
  projectsHeading,
  projectsIndexLink,
} from "@/data/projects";
import { resolveProjectList } from "@/lib/project-disclosure";
import { Icon } from "@/scripts/Icon";

/** Prova antes de discurso: os projetos vêm antes dos serviços. */
export function FeaturedProjects() {
  const featured = resolveProjectList(
    projects.filter((project) => featuredProjectSlugs.includes(project.slug))
  );

  return (
    <section className="bg-white py-section-sm text-neutral-50 @tablet:py-section">
      <Container>
        <div className="flex flex-col gap-12">
          <SectionHeader
            eyebrow={projectsHeading.eyebrow}
            title={projectsHeading.title}
            subtitle={projectsHeading.subtitle}
            size="display"
            tone="dark"
          />

          <ProjectGrid projects={featured} tone="dark" />

          <Link
            href={projectsIndexLink.href}
            className="group inline-flex min-h-11 w-fit items-center gap-2 py-2 text-sm font-medium text-neutral-50 transition-colors hover:text-neutral-300"
          >
            {projectsIndexLink.label}
            <Icon
              name="iconArrowRight"
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
