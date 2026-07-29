import { CtaBlock } from "@/components/shared/CtaBlock";
import { EngagementCard } from "@/components/shared/EngagementCard";
import { ProjectGrid } from "@/components/PageProjetos/ProjectGrid";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { engagementModels } from "@/data/engagement-models";
import { projects } from "@/data/projects";
import { resolveProjectList } from "@/lib/project-disclosure";
import { Icon } from "@/scripts/Icon";
import type { ExtraBlock, Service } from "@/types";

/** Template único das quatro frentes. Oito partes, parametrizadas. */

function ExtraBlockView({ block }: { block: ExtraBlock }) {
  return (
    <div className="flex flex-col gap-6 rounded-card border border-line bg-neutral-25 p-8 @tablet:p-12">
      {block.eyebrow ? <span className="TypographyEyebrow">{block.eyebrow}</span> : null}
      <h3 className="TypographyH3">{block.title}</h3>
      {block.body ? <p className="TypographyBody max-w-prose">{block.body}</p> : null}

      {block.kind === "list" && block.items ? (
        <ul className="grid gap-x-8 @mobile:grid-cols-2">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 border-b border-line py-3">
              <Icon name="iconCheck" className="mt-0.5 shrink-0 text-ink2" />
              <span className="text-base text-ink2">{item}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {block.kind === "table" && block.rows ? (
        <dl className="flex flex-col">
          {block.rows.map((row) => (
            <div
              key={row.term}
              className="grid gap-1 border-b border-line py-4 @mobile:grid-cols-[220px_1fr] @mobile:gap-6"
            >
              <dt className="TypographyBodyStrong">{row.term}</dt>
              <dd className="TypographyBody">{row.description}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}

export function SolutionDetail({ service }: { service: Service }) {
  const related = resolveProjectList(
    projects.filter((project) => project.front === service.slug)
  );

  return (
    <>
      <section className="bg-base pb-16 pt-16 @tablet:pb-24 @tablet:pt-24">
        <Container>
          <div className="flex flex-col gap-8">
            <span className="TypographyIndex">({service.number})</span>
            <h1 className="TypographyH1 max-w-[18ch]">{service.title}</h1>
            <p className="TypographyLead max-w-prose">{service.intro}</p>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-16">
        <Container>
          <div className="flex flex-col gap-8">
            <h2 className="TypographyEyebrow">Aplicações</h2>
            <ul className="grid gap-gutter @mobile:grid-cols-2 @tablet:grid-cols-3">
              {service.applications.map((application) => (
                <li
                  key={application}
                  className="rounded-card border border-line bg-base px-6 py-5 text-base font-medium text-ink"
                >
                  {application}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-base py-section-sm @tablet:py-section">
        <Container>
          <div className="grid gap-12 @tablet:grid-cols-2 @tablet:gap-16">
            <div className="flex flex-col gap-6">
              <h2 className="TypographyEyebrow">O que está incluso</h2>
              <ul className="flex flex-col">
                {service.detail.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-line py-3"
                  >
                    <Icon name="iconCheck" className="mt-0.5 shrink-0 text-ink2" />
                    <span className="text-base text-ink2">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="TypographyEyebrow">O que não está incluso</h2>
              <ul className="flex flex-col">
                {service.detail.notIncluded.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-line py-3"
                  >
                    <Icon name="iconMinus" className="mt-0.5 shrink-0 text-neutral-400" />
                    <span className="text-base text-neutral-500">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {service.detail.extraBlocks.length > 0 ? (
        <section className="bg-base pb-section-sm @tablet:pb-section">
          <Container>
            <div className="flex flex-col gap-gutter">
              {service.detail.extraBlocks.map((block) => (
                <ExtraBlockView key={block.title} block={block} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-ink py-section-sm text-neutral-50 @tablet:py-section">
        <Container>
          <div className="flex flex-col gap-10">
            <h2 className="TypographyH2 max-w-[18ch] text-neutral-50">
              Sinais de que você precisa disso
            </h2>
            <ul className="grid gap-x-12 @tablet:grid-cols-2">
              {service.detail.signals.map((signal) => (
                <li
                  key={signal}
                  className="border-b border-neutral-800 py-5 text-base text-neutral-300"
                >
                  {signal}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-base py-section-sm @tablet:py-section">
        <Container>
          <div className="flex flex-col gap-12">
            <SectionHeader
              eyebrow="Como trabalhamos"
              title="Modelos de contratação aplicáveis"
            />
            <div className="grid gap-gutter @tablet:grid-cols-3">
              {engagementModels.map((model, index) => (
                <EngagementCard key={model.slug} model={model} index={index} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="bg-surface py-section-sm @tablet:py-section">
          <Container>
            <div className="flex flex-col gap-12">
              <div className="flex items-baseline justify-between gap-6">
                <SectionHeader
                  eyebrow="Prova"
                  title="Projetos desta frente"
                  className="flex-1"
                />
                <Badge variant="default">{related.length}</Badge>
              </div>
              <ProjectGrid projects={related} />
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-base py-section-sm @tablet:py-section">
        <Container>
          <div className="flex flex-col gap-8 rounded-card border border-line bg-neutral-25 p-10 @tablet:p-16">
            <h2 className="TypographyH1 max-w-[16ch]">Vamos olhar o seu caso</h2>
            <p className="TypographyLead max-w-measure">
              Conta o que está travando e a gente devolve um caminho, não uma proposta
              genérica de gaveta.
            </p>
            <CtaBlock label="Diagnosticar meu projeto" href="/contato" />
          </div>
        </Container>
      </section>
    </>
  );
}
