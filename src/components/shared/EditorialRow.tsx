import Link from "next/link";
import { Icon } from "@/scripts/Icon";
import { TagList } from "./TagList";

/**
 * Linha editorial numerada, full-width, com seta que reage ao hover da linha inteira.
 * E a peca de Services na Home (`Home.dc.html:71-88`) e do indice de /solucoes
 * (`Solucoes.dc.html:28-37`), por isso mora em `shared/` e nao em uma das duas.
 *
 * O prototipo controla o hover da seta por estado React (`hoveredService`). Aqui o
 * mesmo efeito sai de `group-hover`, que e CSS puro: sem estado, sem re-render, e
 * funciona igual com teclado atraves de `group-focus-visible`.
 */

interface EditorialRowProps {
  number: string;
  title: string;
  body: string;
  tags?: readonly string[];
  /** quando presente, a linha inteira e um link para a rota */
  href?: string;
  headingLevel?: "h2" | "h3";
}

export function EditorialRow({
  number,
  title,
  body,
  tags,
  href,
  headingLevel = "h3",
}: EditorialRowProps) {
  const Heading = headingLevel;
  const titleSizeClass = headingLevel === "h2" ? "text-fluid-row-lg" : "text-fluid-row";

  const content = (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-5">
          <span className="font-mono text-[14px] text-primary-600 transition-colors duration-[250ms] group-hover:text-primary-400">
            ({number})
          </span>
          <Heading
            className={`${titleSizeClass} font-semibold text-ink transition-[color,transform] duration-[250ms] ease-editorial group-hover:translate-x-1 group-hover:text-primary-700`}
          >
            {title}
          </Heading>
        </div>
        <Icon
          name="iconArrowUpRight"
          size={22}
          aria-hidden="true"
          className="shrink-0 text-ink2 transition-[transform,color] duration-[250ms] ease-editorial group-hover:-translate-y-[3px] group-hover:translate-x-[3px] group-hover:text-primary-600 group-focus-visible:-translate-y-[3px] group-focus-visible:translate-x-[3px] group-focus-visible:text-primary-600"
        />
      </div>

      {tags && tags.length > 0 ? (
        <div className="grid gap-6 @tablet:grid-cols-[1.3fr_1fr] @tablet:items-start">
          <p className="max-w-[56ch] text-[16px] leading-[1.6] text-ink2">{body}</p>
          <TagList items={tags} />
        </div>
      ) : (
        <p className="max-w-[64ch] text-[16px] leading-[1.55] text-ink2">{body}</p>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group grid gap-4 border-t border-line py-10 no-underline"
      >
        {content}
      </Link>
    );
  }

  return <div className="group grid gap-5 border-t border-line py-11">{content}</div>;
}
