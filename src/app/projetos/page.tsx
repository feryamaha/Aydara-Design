import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Deliverables } from "@/components/PageProjetos/Deliverables";
import { ProcessRoadmap } from "@/components/PageProjetos/ProcessRoadmap";
import { ProjectTypeTabs } from "@/components/PageProjetos/ProjectTypeTabs";
import { CtaBlock } from "@/components/shared/CtaBlock";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import {
  getSeoByPath,
  projectTypes,
  projectsCta,
  projectsHeading,
  projectsResponsiveNote,
} from "@/data";
import { resolveProjectList } from "@/lib/project-disclosure";

const seo = getSeoByPath("/projetos");

export const metadata: Metadata = {
  title: { absolute: seo?.title ?? "" },
  description: seo?.description,
  alternates: { canonical: "/projetos" },
};

export default function ProjetosPage() {
  const safeTypes = resolveProjectList(projectTypes);

  return (
    <>
      <Container as="section" className="pb-14 pt-[100px]">
        <RevealGroup className="mb-5">
          <RevealItem>
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
              {projectsHeading.eyebrow}
            </p>
          </RevealItem>
        </RevealGroup>

        <RevealLines
          as="h1"
          lines={["Projetos"]}
          className="mb-8 text-fluid-display font-semibold text-ink"
        />

        <RevealGroup preset="blur">
          <RevealItem preset="blur">
            <p className="max-w-[62ch] text-[18px] leading-[1.6] text-ink2">
              {projectsHeading.subtitle}
            </p>
          </RevealItem>
        </RevealGroup>
      </Container>

      <Container as="section" className="pb-12">
        <RevealGroup preset="scale">
          <RevealItem preset="scale">
            <ProjectTypeTabs types={safeTypes} />
          </RevealItem>
        </RevealGroup>
      </Container>

      <Container as="section" className="pb-[100px]">
        <RevealGroup>
          <RevealItem>
            <div className="flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-8 @tablet:flex-row @tablet:items-start @tablet:gap-12">
              <h2 className="max-w-[24ch] shrink-0 text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-ink">
                {projectsResponsiveNote.title}
              </h2>
              <p className="max-w-[62ch] text-[16px] leading-[1.65] text-ink2">
                {projectsResponsiveNote.body}
              </p>
            </div>
          </RevealItem>
        </RevealGroup>
      </Container>

      <ProcessRoadmap />

      <Deliverables />

      <Container as="section" className="py-24">
        <RevealGroup preset="scale">
          <RevealItem preset="scale">
            <CtaBlock
              size="md"
              heading={{ title: projectsCta.title }}
              cta={{ label: projectsCta.label, href: projectsCta.href }}
            />
          </RevealItem>
        </RevealGroup>
      </Container>
    </>
  );
}
