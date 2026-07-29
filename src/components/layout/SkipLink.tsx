import { uiStrings } from "@/data/ui-strings";

/** Primeiro elemento focável da página. WCAG 2.1 AA. */
export function SkipLink() {
  return (
    <a
      href={`#${uiStrings.mainLandmark}`}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-ink focus:px-6 focus:py-3 focus:text-sm focus:font-medium focus:text-neutral-50"
    >
      {uiStrings.skipToContent}
    </a>
  );
}
