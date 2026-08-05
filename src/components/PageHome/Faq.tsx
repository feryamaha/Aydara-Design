"use client";

import { Container } from "@/components/ui/Container";
import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { useFaq } from "@/hooks/PageHome/useFaq.hook";
import { faqHeading, faqIntro, faqItems } from "@/data";

export function Faq() {
  const faq = useFaq();

  return (
    <Container as="section" className="py-[120px]">
      <div className="grid gap-14 @tablet:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] @tablet:gap-20">
        <div className="@tablet:sticky @tablet:top-[120px] @tablet:self-start">
          <RevealLines
            lines={faqHeading.title ? [faqHeading.title] : []}
            className="text-fluid-display font-semibold text-ink"
          />
          <RevealGroup preset="blur" className="mt-8 max-w-[46ch]">
            <RevealItem preset="blur">
              <p className="text-[17px] leading-[1.6] text-ink2">{faqIntro}</p>
            </RevealItem>
          </RevealGroup>
        </div>

        <RevealGroup className="flex flex-col gap-2" stagger={0.06}>
          {faqItems.map((item, index) => {
            const isOpen = faq.isOpen(index);
            const panelId = `${item.id}-painel`;
            const buttonId = `${item.id}-botao`;

            return (
              <RevealItem key={item.id}>
                <div
                  className={`group rounded-card border transition-[background-color,border-color] duration-300 ${
                    isOpen
                      ? "border-ink bg-ink"
                      : "border-line bg-neutral-25 hover:border-neutral-300"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => faq.toggle(index)}
                      className="flex w-full items-center justify-between gap-6 border-none bg-transparent px-7 py-6 text-left"
                    >
                      <span
                        className={`text-[17px] font-semibold leading-[1.35] tracking-[-0.01em] transition-colors duration-300 ${
                          isOpen ? "text-paper" : "text-ink"
                        }`}
                      >
                        {item.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-300 ease-editorial ${
                          isOpen
                            ? "rotate-45 border-paper/30 bg-paper/10"
                            : "border-line bg-base group-hover:border-primary-400"
                        }`}
                      >
                        <span
                          className={`absolute h-[1.5px] w-[13px] rounded-full transition-colors duration-300 ${
                            isOpen ? "bg-paper" : "bg-ink"
                          }`}
                        />
                        <span
                          className={`absolute h-[13px] w-[1.5px] rounded-full transition-colors duration-300 ${
                            isOpen ? "bg-paper" : "bg-ink"
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <section
                    id={panelId}
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-[400ms] ease-editorial ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[62ch] px-7 pb-7 text-[15px] leading-[1.65] text-neutral-300">
                        {item.answer}
                      </p>
                    </div>
                  </section>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </Container>
  );
}
