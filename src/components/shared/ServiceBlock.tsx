import Link from "next/link";
import type { Service } from "@/types";
import { Icon } from "@/scripts/Icon";
import { cn } from "@/lib/utils";

interface ServiceBlockProps {
  service: Service;
  className?: string;
  tone?: "light" | "dark";
}

/** Bloco numerado (001 a 004), abrindo com "Quando ..." e a lista Aplicações. */
export function ServiceBlock({ service, className, tone = "light" }: ServiceBlockProps) {
  const dark = tone === "dark";

  return (
    <article
      className={cn(
        "grid gap-8 border-t py-12 @tablet:grid-cols-12 @tablet:gap-6",
        dark ? "border-neutral-800" : "border-line",
        className
      )}
    >
      <div className="@tablet:col-span-1">
        <span className={cn("TypographyIndex", dark && "text-neutral-400")}>
          ({service.number})
        </span>
      </div>

      <div className="flex flex-col gap-5 @tablet:col-span-6">
        <h3 className={cn("TypographyH3", dark && "text-neutral-50")}>
          <Link
            href={`/solucoes/${service.slug}`}
            className="transition-colors hover:text-ink2"
          >
            {service.title}
          </Link>
        </h3>
        <p className={cn("TypographyBody max-w-prose", dark && "text-neutral-300")}>
          {service.intro}
        </p>
        <Link
          href={`/solucoes/${service.slug}`}
          className={cn(
            "group inline-flex min-h-11 w-fit items-center gap-2 py-2 text-sm font-medium transition-colors",
            dark ? "text-neutral-50 hover:text-ink2" : "text-ink hover:text-ink2"
          )}
        >
          Ver a frente completa
          <Icon
            name="iconArrowRight"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>

      <div className="@tablet:col-span-5">
        <h4 className={cn("TypographyEyebrow", dark && "text-neutral-400")}>
          Aplicações
        </h4>
        <ul className="mt-4 flex flex-col gap-2">
          {service.applications.map((application) => (
            <li
              key={application}
              className={cn(
                "border-b py-2 text-sm",
                dark ? "border-neutral-800 text-neutral-300" : "border-line text-ink2"
              )}
            >
              {application}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
