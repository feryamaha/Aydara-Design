import type { Metadata } from "next";
import { LegalSection } from "@/components/PageLegal/LegalSection";
import { getSeoByPath, privacyPolicy } from "@/data";

const seo = getSeoByPath("/legal/privacidade");

export const metadata: Metadata = {
  title: { absolute: seo?.title ?? "" },
  description: seo?.description,
  alternates: { canonical: "/legal/privacidade" },
};

export default function PrivacidadePage() {
  return <LegalSection content={privacyPolicy} currentHref="/legal/privacidade" />;
}
