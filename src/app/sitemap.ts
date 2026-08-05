import type { MetadataRoute } from "next";
import { seoRoutes } from "@/data/seo";
import { siteConfig } from "@/data/site-config";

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
