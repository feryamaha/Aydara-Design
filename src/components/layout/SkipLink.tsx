import { uiStrings } from "@/data";

export function SkipLink() {
  return (
    <a
      href={`#${uiStrings.mainLandmark}`}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-soft focus:bg-ink focus:px-4 focus:py-3 focus:text-[14px] focus:font-semibold focus:text-neutral-50"
    >
      {uiStrings.skipToContent}
    </a>
  );
}
