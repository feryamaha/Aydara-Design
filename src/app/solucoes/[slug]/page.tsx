import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionDetail } from "@/components/PageSolucoes/SolutionDetail";
import { getSeoByPath, getServiceBySlug, services } from "@/data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const seo = getSeoByPath(`/solucoes/${slug}`);

  return {
    // `absolute`: os titulos de `seo.ts` ja terminam em "| Aydara"
    title: { absolute: seo?.title ?? `${service.title} | Aydara` },
    description: seo?.description ?? service.intro,
    alternates: { canonical: `/solucoes/${slug}` },
  };
}

export default async function SolucaoPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  return <SolutionDetail service={service} />;
}
