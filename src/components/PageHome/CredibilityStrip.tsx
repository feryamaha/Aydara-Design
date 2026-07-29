import { Container } from "@/components/ui/Container";
import { credibilityContent } from "@/data/PageHome/hero";

/**
 * Faixa de credibilidade por setor. Sem logotipo de cliente e sem nome de
 * cliente, por lei do repositório (AGENTS.md, invariantes 8 e 12).
 */
export function CredibilityStrip() {
  return (
    <section className="border-y border-line bg-surface py-10">
      <Container>
        <div className="flex flex-col gap-6 @tablet:flex-row @tablet:items-center @tablet:gap-12">
          <h2 className="TypographyEyebrow shrink-0">{credibilityContent.label}</h2>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {credibilityContent.items.map((item) => (
              <li key={item} className="TypographyBodyStrong">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
