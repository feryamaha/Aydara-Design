import { Container } from "@/components/ui/Container";
import { problemContent } from "@/data/PageHome/why-aydara";
import { Icon } from "@/scripts/Icon";

/** Bloco escuro como pontuação de ritmo. Não é dark theme. */
export function Problem() {
  return (
    <section className="bg-white py-section-sm text-neutral-50 @tablet:py-section">
      <Container>
        <div className="flex flex-col gap-14">
          <h2 className="TypographyH2 max-w-[14ch] text-neutral-800">
            {problemContent.title}
          </h2>

          <div className="grid gap-12 @tablet:grid-cols-12 @tablet:gap-6">
            <p className="TypographyLead max-w-prose text-neutral-100 @tablet:col-span-6">
              {problemContent.body}
            </p>

            <div className="flex flex-col gap-6 @tablet:col-span-6">
              <h3 className="TypographyEyebrow text-neutral-100">
                {problemContent.subtitle}
              </h3>
              <ul className="flex flex-col gap-1">
                {problemContent.differentials.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 rounded-md border border-neutral-800 py-4 px-2"
                  >
                    {/* <Icon name="iconCheck" className="mt-0.5 shrink-0 text-neutral-500" /> */}
                    <span className="text-base text-neutral-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
