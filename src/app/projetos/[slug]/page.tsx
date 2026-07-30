import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/PageProjetos/ProjectDetail";
import { getProjectBySlug, projects, siteConfig } from "@/data";
import { resolveProjectDisclosure } from "@/lib/project-disclosure";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: { absolute: `${project.title} | ${siteConfig.brand}` },
    description: project.challenge,
    alternates: { canonical: `/projetos/${slug}` },
  };
}

export default async function ProjetoPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  // trava de sigilo: a UI so recebe a projecao segura
  const safeProject = resolveProjectDisclosure(project);

  return <ProjectDetail project={safeProject} />;
}
