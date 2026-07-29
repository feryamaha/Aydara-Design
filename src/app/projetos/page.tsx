import type { Metadata } from "next";
import { ProjectGrid } from "@/components/PageProjetos/ProjectGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects, projectsHeading } from "@/data/projects";
import { getSeoByPath } from "@/data/seo";
import { resolveProjectList } from "@/lib/project-disclosure";

const seo = getSeoByPath("/projetos");

export const metadata: Metadata = {
  title: seo?.title ? { absolute: seo.title } : undefined,
  description: seo?.description,
  alternates: { canonical: "/projetos" },
};

export default function ProjectsPage() {
  const safeProjects = resolveProjectList(projects);

  return (
    <section className="bg-base py-16 @tablet:py-24">
      <Container>
        <div className="flex flex-col gap-12">
          <SectionHeader
            as="h1"
            eyebrow={projectsHeading.eyebrow}
            title={projectsHeading.title}
            subtitle={projectsHeading.subtitle}
            counter={`(${safeProjects.length})`}
            size="display"
          />
          <ProjectGrid projects={safeProjects} />
        </div>
      </Container>
    </section>
  );
}
