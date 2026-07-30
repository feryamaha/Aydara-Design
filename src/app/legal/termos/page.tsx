import type { Metadata } from "next";
import { LegalSection } from "@/components/PageLegal/LegalSection";
import { getSeoByPath, termsOfUse } from "@/data";

const seo = getSeoByPath("/legal/termos");

export const metadata: Metadata = {
  // `absolute` evita o sufixo duplo: os titulos de `seo.ts` ja terminam em
  // "| Aydara", e o template do layout raiz acrescentaria outro.
  title: { absolute: seo?.title ?? "" },
  description: seo?.description,
  alternates: { canonical: "/legal/termos" },
};

export default function TermosPage() {
  return <LegalSection content={termsOfUse} currentHref="/legal/termos" />;
}
