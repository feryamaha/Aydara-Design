import type { Metadata } from "next";
import { LegalSection } from "@/components/PageLegal/LegalSection";
import { getSeoByPath, privacyPolicy } from "@/data";

const seo = getSeoByPath("/legal/privacidade");

export const metadata: Metadata = {
  // `absolute` evita o sufixo duplo: os titulos de `seo.ts` ja terminam em
  // "| Aydara", e o template do layout raiz acrescentaria outro.
  title: { absolute: seo?.title ?? "" },
  description: seo?.description,
  alternates: { canonical: "/legal/privacidade" },
};

export default function PrivacidadePage() {
  return <LegalSection content={privacyPolicy} currentHref="/legal/privacidade" />;
}
