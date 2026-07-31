import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { TagList } from "@/components/shared/TagList";
import { Icon } from "@/scripts/Icon";
import { projectCategoryLabel, projectDetailLabels } from "@/data";
import type { SafeProject } from "@/types";

/**
 * Pagina de case, na media entre as duas referencias lidas em 30/07/2026.
 *
 * De `insany.com.br/projetos/uol-edtech` vem a espinha: introducao, ficha tecnica em
 * grade, "O cenario", "Desafios" em lista e "Resultados".
 * De `auclandesign.com/cases/Owna` vem a profundidade: blocos por entregavel, cada um com
 * etiqueta, disciplina, titulo e narrativa, e a lista numerada de funcionalidades.
 *
 * Como a Aydara ainda nao tem projeto de cliente divulgavel, o case e do **tipo de
 * produto**: abrir "Sites" mostra como um site e construido. Isso resolve a invariante 12
 * do `AGENTS.md` sem deixar a pagina vazia, e nao promete cliente que nao existe.
 *
 * Recebe `SafeProject`. Nenhum campo de marca de cliente existe neste tipo.
 */

interface ProjectDetailProps {
  project: SafeProject;
  outros: readonly { slug: string; title: string; category: SafeProject["category"] }[];
}

export function ProjectDetail({ project, outros }: ProjectDetailProps) {
  return (
    <article className="pb-[120px]">
      <div className="mx-auto max-w-[1000px] px-[5%] pt-[100px]">
        <Link
          href="/projetos"
          className="group mb-10 inline-flex items-center gap-2 text-[14px] font-medium text-ink2 no-underline transition-colors hover:text-ink"
        >
          <Icon
            name="iconChevronLeft"
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
          {projectDetailLabels.back}
        </Link>

        <RevealGroup className="mb-6">
          <RevealItem>
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-primary-600">
              {projectCategoryLabel[project.category]}
            </p>
          </RevealItem>
        </RevealGroup>

        <RevealLines
          as="h1"
          lines={[project.title]}
          className="mb-12 max-w-[18ch] text-[clamp(2.4rem,5.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink"
        />
      </div>

      {/* capa em largura maior que o texto, como nas duas referencias */}
      <div className="mx-auto mb-16 max-w-containerLarge px-[5%]">
        <RevealGroup preset="scale">
          <RevealItem preset="scale">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] border border-line">
              <Image
                src={project.cover}
                alt=""
                fill
                sizes="(min-width: 999px) 1200px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </RevealItem>
        </RevealGroup>
      </div>

      <div className="mx-auto max-w-[1000px] px-[5%]">
        {/* introducao mais ficha tecnica, o topo da Insany */}
        <RevealGroup
          preset="blur"
          className="mb-20 grid gap-12 @tablet:grid-cols-[1.4fr_1fr]"
          stagger={0.12}
        >
          <RevealItem preset="blur">
            <h2 className="mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
              {projectDetailLabels.intro}
            </h2>
            <p className="text-[18px] leading-[1.65] text-ink">{project.intro}</p>
          </RevealItem>

          <RevealItem preset="blur">
            <dl className="flex flex-col">
              {project.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-6 border-t border-line py-3.5"
                >
                  <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-[15px] font-medium text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
              <div className="border-t border-line" />
            </dl>
          </RevealItem>
        </RevealGroup>

        {/* o cenario */}
        <RevealGroup preset="blur" className="mb-20 max-w-[64ch]">
          <RevealItem preset="blur">
            <h2 className="mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
              {projectDetailLabels.scenario}
            </h2>
            <p className="mb-5 text-[clamp(1.5rem,3vw,2.1rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-ink">
              {project.scenarioTitle}
            </p>
            <p className="text-[17px] leading-[1.7] text-ink2">{project.scenarioBody}</p>
          </RevealItem>
        </RevealGroup>
      </div>

      {/* desafios, em bloco escuro para dar ritmo, como a pontuacao do resto do site */}
      <section className="mb-20 bg-black px-[5%] py-[100px]">
        <div className="mx-auto max-w-[1000px]">
          <RevealGroup className="mb-10">
            <RevealItem>
              <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-neutral-500">
                {projectDetailLabels.challenges}
              </p>
              <h2 className="max-w-[20ch] text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.04em] text-paper">
                {project.challengesTitle}
              </h2>
            </RevealItem>
          </RevealGroup>

          <RevealGroup className="grid gap-x-12 @mobile:grid-cols-2" stagger={0.08}>
            {project.challenges.map((item) => (
              <RevealItem key={item}>
                <div className="flex items-start gap-4 border-t border-neutral-800 py-5">
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] bg-primary-300"
                  />
                  <p className="text-[16px] leading-[1.55] text-neutral-200">{item}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-[5%]">
        {/* blocos por entregavel, o gesto da Auclan */}
        <RevealGroup className="mb-8">
          <RevealItem>
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
              {projectDetailLabels.blocks}
            </p>
          </RevealItem>
        </RevealGroup>

        <div className="mb-20 flex flex-col">
          {project.blocks.map((block) => (
            <RevealGroup
              key={block.id}
              preset="blur"
              className="grid gap-6 border-t border-line py-12 @tablet:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] @tablet:gap-14"
              stagger={0.1}
            >
              <RevealItem preset="blur">
                <p className="text-[15px] font-semibold text-ink">{block.eyebrow}</p>
                <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.08em] text-primary-600">
                  {block.discipline}
                </p>
              </RevealItem>

              <RevealItem preset="blur">
                <h3 className="mb-4 max-w-[24ch] text-[clamp(1.25rem,2.4vw,1.7rem)] font-semibold leading-[1.25] tracking-[-0.03em] text-ink">
                  {block.title}
                </h3>
                <p className="max-w-[62ch] text-[16px] leading-[1.7] text-ink2">
                  {block.body}
                </p>
              </RevealItem>
            </RevealGroup>
          ))}
          <div className="border-t border-line" />
        </div>

        {/* lista numerada de entregaveis, o outro gesto da Auclan */}
        <RevealGroup className="mb-8">
          <RevealItem>
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
              {projectDetailLabels.features}
            </p>
          </RevealItem>
        </RevealGroup>

        <RevealGroup
          preset="scale"
          className="mb-20 grid gap-px overflow-hidden rounded-card border border-line bg-line @mobile:grid-cols-2 @tablet:grid-cols-3"
          stagger={0.07}
        >
          {project.features.map((feature) => (
            <RevealItem key={feature.number} preset="scale" className="bg-neutral-25">
              <div className="flex h-full flex-col gap-2.5 p-8">
                <span className="font-mono text-[12px] text-primary-600">
                  {feature.number}
                </span>
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
                  {feature.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-ink2">{feature.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* resultados */}
        <RevealGroup preset="blur" className="mb-20 max-w-[64ch]">
          <RevealItem preset="blur">
            <h2 className="mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
              {projectDetailLabels.results}
            </h2>
            <p className="mb-5 text-[clamp(1.5rem,3vw,2.1rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-ink">
              {project.resultsTitle}
            </p>
            <p className="text-[17px] leading-[1.7] text-ink2">{project.resultsBody}</p>
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="mb-20">
          <RevealItem>
            <h2 className="mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink2">
              {projectDetailLabels.capabilities}
            </h2>
            <TagList items={project.capabilities} />
          </RevealItem>
        </RevealGroup>

        {/* mais projetos, o fecho da Insany */}
        <RevealGroup className="border-t border-line pt-12">
          <RevealItem>
            <div className="mb-8 flex items-baseline justify-between gap-6">
              <h2 className="text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold tracking-[-0.03em] text-ink">
                {projectDetailLabels.more}
              </h2>
              <Link
                href="/projetos"
                className="text-[14px] font-medium text-ink2 no-underline transition-colors hover:text-ink"
              >
                Ver todos
              </Link>
            </div>
          </RevealItem>

          <RevealItem>
            <div className="grid gap-5 @mobile:grid-cols-2">
              {outros.map((outro) => (
                <Link
                  key={outro.slug}
                  href={`/projetos/${outro.slug}`}
                  className="group flex items-center justify-between gap-6 rounded-card border border-line bg-neutral-25 p-7 no-underline transition-[border-color,background-color] duration-300 hover:border-ink hover:bg-ink"
                >
                  <span className="flex flex-col gap-1.5">
                    <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-primary-600 transition-colors duration-300 group-hover:text-primary-300">
                      {projectCategoryLabel[outro.category]}
                    </span>
                    <span className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-paper">
                      {outro.title}
                    </span>
                  </span>
                  <Icon
                    name="iconArrowUpRight"
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-ink2 transition-[transform,color] duration-300 ease-editorial group-hover:-translate-y-[3px] group-hover:translate-x-[3px] group-hover:text-paper"
                  />
                </Link>
              ))}
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </article>
  );
}
