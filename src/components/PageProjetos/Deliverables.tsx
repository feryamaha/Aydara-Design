import { RevealGroup, RevealItem, RevealLines } from "@/components/shared/Reveal";
import { Icon } from "@/scripts/Icon";
import { deliverableItems, deliverablesHeading } from "@/data";

/**
 * "O que voce recebe", secao unica da pagina.
 *
 * Ordem literal do Fernando em 05/08/2026: este bloco e padrao para qualquer projeto, seja
 * site, app, landing page ou dashboard, e estava repetido dentro de cada tipo. Aqui ele
 * aparece uma vez so.
 *
 * Componente de servidor: nao ha estado nem interacao, entao nada disso precisa ir para o
 * pacote do cliente.
 */

export function Deliverables() {
  return (
    <section className="bg-surface px-[5%] py-[100px]">
      <div className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge">
        <RevealGroup className="mb-14 max-w-[52ch]">
          <RevealItem>
            <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.1em] text-ink2">
              {deliverablesHeading.eyebrow}
            </p>
          </RevealItem>

          <RevealLines
            lines={["O que fica com você", "quando o projeto acaba"]}
            className="mb-5 text-[clamp(1.9rem,4.2vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-ink"
          />

          <RevealItem>
            <p className="text-[17px] leading-[1.6] text-ink2">
              {deliverablesHeading.subtitle}
            </p>
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="grid gap-px overflow-hidden rounded-[18px] border border-line bg-line @mobile:grid-cols-2 @tablet:grid-cols-3">
          {deliverableItems.map((item) => (
            <RevealItem key={item.title} className="bg-neutral-25 p-8">
              <Icon
                name="iconCheck"
                size={18}
                aria-hidden="true"
                className="mb-5 text-primary-600"
              />
              <h3 className="mb-3 text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-ink">
                {item.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-ink2">{item.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
