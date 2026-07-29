import { Badge } from "@/components/ui/Badge";
import { engagementExclusiveLabel } from "@/data/engagement-models";
import type { EngagementModel } from "@/types";
import { cn } from "@/lib/utils";

interface EngagementCardProps {
  model: EngagementModel;
  index: number;
  className?: string;
}

export function EngagementCard({ model, index, className }: EngagementCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col gap-5 rounded-card border border-line bg-neutral-25 p-8 transition-colors duration-200 hover:bg-black",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="TypographyIndex group-hover:text-white/50">{String(index + 1).padStart(2, "0")}</span>
        {model.exclusive ? (
          <Badge variant="light">{engagementExclusiveLabel}</Badge>
        ) : null}
      </div>

      <h3 className="TypographyH3 group-hover:text-white">{model.name}</h3>
      <p className="TypographyBody max-w-prose group-hover:text-white/70">{model.description}</p>
    </article>
  );
}
