import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import type { SafeProject } from "@/types";

interface ProjectDetailProps {
  /** Só aceita a projeção segura de `resolveProjectDisclosure`. */
  project: SafeProject;
}

const disclosureLabel: Record<SafeProject["disclosure"], string> = {
  public: "Divulgação autorizada",
  anonymized: "Projeto anonimizado",
  own_product: "Produto próprio",
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <>
      <section className="bg-base pt-16 @tablet:pt-24">
        <Container>
          <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="light">{disclosureLabel[project.disclosure]}</Badge>
              <Badge variant="default">{project.deliveryType}</Badge>
              <span className="TypographyMono">/ {project.year}</span>
            </div>

            <h1 className="TypographyH1 max-w-prose">{project.title}</h1>

            <dl className="grid gap-gutter border-t border-line pt-8 @mobile:grid-cols-2 @tablet:grid-cols-4">
              <div className="flex flex-col gap-1">
                <dt className="TypographyEyebrow">Setor</dt>
                <dd className="TypographyBodyStrong">{project.sector}</dd>
              </div>
              {project.scale ? (
                <div className="flex flex-col gap-1">
                  <dt className="TypographyEyebrow">Porte</dt>
                  <dd className="TypographyBodyStrong">{project.scale}</dd>
                </div>
              ) : null}
              <div className="flex flex-col gap-1">
                <dt className="TypographyEyebrow">Entrega</dt>
                <dd className="TypographyBodyStrong">{project.deliveryType}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="TypographyEyebrow">Ano</dt>
                <dd className="TypographyBodyStrong">{project.year}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <section className="bg-base py-section-sm @tablet:py-section">
        <Container>
          <div className="grid gap-12 @tablet:grid-cols-12 @tablet:gap-6">
            <div className="flex flex-col gap-12 @tablet:col-span-7">
              <div className="flex flex-col gap-4">
                <h2 className="TypographyEyebrow">Desafio</h2>
                <p className="TypographyBody max-w-prose">{project.challenge}</p>
              </div>

              <div className="flex flex-col gap-4">
                <h2 className="TypographyEyebrow">Solução</h2>
                <p className="TypographyBody max-w-prose">{project.solution}</p>
              </div>

              {project.whyItMatters ? (
                <div className="flex flex-col gap-4 rounded-card bg-surface p-8">
                  <h2 className="TypographyEyebrow">Por que este projeto importa</h2>
                  <p className="TypographyBody max-w-prose">{project.whyItMatters}</p>
                </div>
              ) : null}
            </div>

            <div className="flex flex-col gap-10 @tablet:col-span-5">
              <div className="flex flex-col gap-4">
                <h2 className="TypographyEyebrow">Entrega</h2>
                <ul className="flex flex-col">
                  {project.delivery.map((item) => (
                    <li
                      key={item}
                      className="border-b border-line py-3 text-sm text-ink2"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <h2 className="TypographyEyebrow">Stack</h2>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <Badge variant="default">{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
