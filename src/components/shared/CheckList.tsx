interface CheckListProps {
  items: readonly string[];
  tone?: "light" | "dark";
  className?: string;
}

export function CheckList({ items, tone = "light", className = "" }: CheckListProps) {
  const isDark = tone === "dark";
  const dividerClass = isDark ? "border-neutral-800" : "border-line";

  return (
    <div className={`flex flex-col ${className}`}>
      {items.map((item) => (
        <div
          key={item}
          className={`flex items-start gap-4 border-t ${dividerClass} ${
            isDark ? "py-5" : "py-3.5"
          }`}
        >
          <span
            aria-hidden="true"
            className={`mt-[7px] h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px] ${
              isDark ? "bg-accent2-300" : "bg-accent2-500"
            }`}
          />
          <p
            className={
              isDark
                ? "text-[16px] leading-[1.5] text-neutral-200"
                : "text-[15px] leading-[1.5] text-ink"
            }
          >
            {item}
          </p>
        </div>
      ))}
      <div className={`border-t ${dividerClass}`} />
    </div>
  );
}
