import type { Metadata } from "next";
import { Fragment_Mono, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HighlightCursor } from "@/components/layout/HighlightCursor";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { ScrollHover } from "@/components/layout/ScrollHover";
import { SkipLink } from "@/components/layout/SkipLink";
import { getSeoByPath, siteConfig, uiStrings } from "@/data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fragmentMono",
  weight: "400",
});

const home = getSeoByPath("/");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: home?.title ?? `${siteConfig.brand} | ${siteConfig.descriptor}`,
    template: `%s | ${siteConfig.brand}`,
  },
  description: home?.description ?? siteConfig.positioning,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      {
        url: "/assets/branding-aydara/favicon-light.ico",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/assets/branding-aydara/favicon-dark.ico",
        media: "(prefers-color-scheme: dark)",
      },
      { url: "/assets/branding-aydara/aydara-symbol-light.png", type: "image/png" },
    ],
    apple: "/assets/branding-aydara/aydara-symbol-light.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.brand,
    url: siteConfig.url,
    title: home?.title ?? siteConfig.brand,
    description: home?.description ?? siteConfig.positioning,
  },
  twitter: {
    card: "summary_large_image",
    title: home?.title ?? siteConfig.brand,
    description: home?.description ?? siteConfig.positioning,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brand,
    description: siteConfig.positioning,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Marília",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    sameAs: [siteConfig.linkedin, siteConfig.github],
  };

  return (
    <html lang="pt-BR" className={`${inter.variable} ${fragmentMono.variable}`}>
      <body>
        <MotionProvider>
          <ScrollHover />
          <SkipLink />
          <HighlightCursor />
          <Header />
          <main id={uiStrings.mainLandmark}>{children}</main>
          <Footer />
        </MotionProvider>
        <script type="application/ld+json">{JSON.stringify(organizationJsonLd)}</script>
      </body>
    </html>
  );
}
