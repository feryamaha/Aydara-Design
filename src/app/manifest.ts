import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.brand}, ${siteConfig.descriptor}`,
    short_name: siteConfig.brand,
    description: siteConfig.positioning,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#F7F8FA",
    theme_color: "#141926",
    lang: "pt-BR",
    categories: ["business", "design", "productivity"],
    icons: [
      {
        src: "/assets/branding-aydara/aydara-symbol-light.png",
        sizes: "1024x1024",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/branding-aydara/aydara-symbol-light.png",
        sizes: "1024x1024",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
