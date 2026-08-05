import type { MetadataRoute } from "next";
import { seoRoutes } from "@/data/seo";
import { siteConfig } from "@/data/site-config";

/**
 * Desde a unificacao de 05/08/2026 nao existem mais rotas por projeto nem /solucoes: os
 * quatro tipos vivem em abas de /projetos, que ja esta em `seoRoutes`. O sitemap voltou a
 * ser exatamente a lista de rotas do SEO.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  return seoRoutes.map((route) => ({
    url: route.path === "/" ? base : `${base}${route.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route.path === "/" ? 1 : 0.7,
  }));
}
