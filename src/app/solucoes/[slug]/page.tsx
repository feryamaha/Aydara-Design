import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionDetail } from "@/components/PageSolucoes/SolutionDetail";
import { getServiceBySlug, services } from "@/data/services";
import { getSeoByPath } from "@/data/seo";
import { siteConfig } from "@/data/site-config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const seo = getSeoByPath(`/solucoes/${slug}`);
  if (!seo) return {};

  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: `/solucoes/${slug}` },
    openGraph: { title: seo.title, description: seo.description },
  };
}

export default async function SolutionPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.intro,
    serviceType: service.title,
    areaServed: "BR",
    provider: {
      "@type": "Organization",
      name: siteConfig.brand,
      url: siteConfig.url,
    },
    url: `${siteConfig.url}/solucoes/${service.slug}`,
  };

  return (
    <>
      <SolutionDetail service={service} />
      <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
    </>
  );
}
