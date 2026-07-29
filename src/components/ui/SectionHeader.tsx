import { Reveal } from "@/components/shared/Reveal";
import type { SectionHeading } from "@/types";
import { cn } from "@/lib/utils";

interface SectionHeaderProps extends SectionHeading {
  className?: string;
  tone?: "light" | "dark";
  size?: "display" | "title";
  as?: "h1" | "h2";
}

/** Abertura padrão de seção, no ritmo medido do espelho visual. */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  counter,
  className,
  tone = "light",
  size = "title",
  as: Tag = "h2",
}: SectionHeaderProps) {
  const dark = tone === "dark";

  return (
    <Reveal as="header" offset={20} className={cn("flex flex-col gap-5", className)}>
      {(eyebrow || counter) && (
        <div className="flex items-baseline justify-between gap-4">
          {eyebrow ? (
            <span className={cn("TypographyEyebrow", dark && "text-neutral-300")}>
              {eyebrow}
            </span>
          ) : (
            <span />
          )}
          {counter ? (
            <span className={cn("TypographyMono", dark && "text-neutral-400")}>
              {counter}
            </span>
          ) : null}
        </div>
      )}

      <Tag
        className={cn(
          size === "display" ? "TypographyDisplay" : "TypographyH1",
          dark && "text-neutral-50"
        )}
      >
        {title}
      </Tag>

      {subtitle ? (
        <p className={cn("TypographyLead max-w-measure", dark && "text-neutral-300")}>
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
