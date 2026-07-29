import type { Metadata } from "next";
import { LegalPage } from "@/components/PageLegal/LegalSection";
import { privacyPolicy } from "@/data/legal";
import { getSeoByPath } from "@/data/seo";

const seo = getSeoByPath("/legal/privacidade");

export const metadata: Metadata = {
  title: seo?.title ? { absolute: seo.title } : undefined,
  description: seo?.description,
  alternates: { canonical: "/legal/privacidade" },
};

export default function PrivacyPage() {
  return <LegalPage content={privacyPolicy} />;
}
