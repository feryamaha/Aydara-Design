import { siteConfig } from "@/data/site-config";

/** Helpers puros, sem domínio. */

export function formatIndex(value: number | string): string {
  return `(${String(value).padStart(3, "0")})`;
}

export function formatCounter(total: number): string {
  return `(${total})`;
}

export function whatsappHref(message = siteConfig.whatsappMessage): string {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoHref(subject?: string): string {
  const base = `mailto:${siteConfig.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}

export function telHref(): string {
  return `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;
}

export function absoluteUrl(path: string): string {
  const base = siteConfig.url.replace(/\/$/, "");
  return path === "/" ? base : `${base}${path}`;
}
