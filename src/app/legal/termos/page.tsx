import type { Metadata } from "next";
import { LegalPage } from "@/components/PageLegal/LegalSection";
import { termsOfUse } from "@/data/legal";
import { getSeoByPath } from "@/data/seo";

const seo = getSeoByPath("/legal/termos");

export const metadata: Metadata = {
  title: seo?.title ? { absolute: seo.title } : undefined,
  description: seo?.description,
  alternates: { canonical: "/legal/termos" },
};

export default function TermsPage() {
  return <LegalPage content={termsOfUse} />;
}
