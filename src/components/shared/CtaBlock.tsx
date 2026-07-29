import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface CtaBlockProps {
  label: string;
  href: string;
  className?: string;
  tone?: "light" | "dark";
}

/** CTA de seção, sempre em linguagem de diagnóstico, nunca de compra. */
export function CtaBlock({ label, href, className, tone = "light" }: CtaBlockProps) {
  return (
    <div className={cn("flex", className)}>
      <Button
        href={href}
        variant="primary"
        size="lg"
        icon="icon"
        positionIcon="right"
        className={cn(tone === "dark" && "bg-neutral-50 text-ink hover:bg-neutral-200")}
      >
        {label}
      </Button>
    </div>
  );
}
