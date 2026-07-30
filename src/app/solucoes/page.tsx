import type { Metadata } from "next";
import { SolutionTabs } from "@/components/PageSolucoes/SolutionTabs";
import { CtaBlock } from "@/components/shared/CtaBlock";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { getSeoByPath, services, solutionsCta, solutionsPageHeading } from "@/data";

const seo = getSeoByPath("/solucoes");

export const metadata: Metadata = {
  // `absolute` evita o sufixo duplo: os titulos de `seo.ts` ja terminam em
  // "| Aydara", e o template do layout raiz acrescentaria outro.
  title: { absolute: seo?.title ?? "" },
  description: seo?.description,
  alternates: { canonical: "/solucoes" },
};

/**
 * Layout no padrao de `insany.com.br/insights`: titulo display gigante, paragrafo curto e
 * o conteudo condensado logo abaixo. A copy segue `auclandesign.com/oque-fazemos`, que
 * fala do problema e do resultado do cliente, sem citar linguagem, framework ou setor.
 */

export default function SolucoesPage() {
  return (
    <>
      <section className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] pb-16 pt-[100px]">
        <RevealGroup className="mb-5">
          <RevealItem>
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
              {solutionsPageHeading.eyebrow}
            </p>
          </RevealItem>
        </RevealGroup>

        <RevealLines
          as="h1"
          lines={["Soluções"]}
          className="mb-8 text-fluid-display font-semibold text-ink"
        />

        <RevealGroup preset="blur">
          <RevealItem preset="blur">
            <p className="max-w-[62ch] text-[18px] leading-[1.6] text-ink2">
              {solutionsPageHeading.subtitle}
            </p>
          </RevealItem>
        </RevealGroup>
      </section>

      <section className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] pb-[100px]">
        <RevealGroup preset="scale">
          <RevealItem preset="scale">
            <SolutionTabs services={services} />
          </RevealItem>
        </RevealGroup>
      </section>

      <section className="px-[5%] pb-24">
        <RevealGroup preset="scale">
          <RevealItem preset="scale">
            <CtaBlock
              size="md"
              heading={{ title: solutionsCta.title }}
              cta={{ label: solutionsCta.label, href: solutionsCta.href }}
            />
          </RevealItem>
        </RevealGroup>
      </section>
    </>
  );
}
