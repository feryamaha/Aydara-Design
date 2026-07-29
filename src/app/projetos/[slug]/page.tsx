import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/PageProjetos/ProjectDetail";
import { Container } from "@/components/ui/Container";
import { projects } from "@/data/projects";
import { uiStrings } from "@/data/ui-strings";
import { resolveProjectDisclosure } from "@/lib/project-disclosure";
import { Icon } from "@/scripts/Icon";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  const safe = resolveProjectDisclosure(project);
  const description = `${safe.deliveryType}, ${safe.sector}, ${safe.year}. ${safe.challenge}`;

  return {
    title: safe.title,
    description: description.slice(0, 158),
    alternates: { canonical: `/projetos/${safe.slug}` },
    openGraph: { title: safe.title, description: description.slice(0, 158) },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  // A UI só recebe a projeção segura. Ver src/lib/project-disclosure.ts.
  const safe = resolveProjectDisclosure(project);

  return (
    <>
      <div className="bg-base pt-10">
        <Container>
          <Link
            href="/projetos"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink2 transition-colors hover:text-ink2"
          >
            <Icon
              name="iconChevronLeft"
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
            {uiStrings.back}
          </Link>
        </Container>
      </div>
      <ProjectDetail project={safe} />
    </>
  );
}
