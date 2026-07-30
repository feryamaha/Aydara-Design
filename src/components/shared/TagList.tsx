/**
 * Etiquetas de aplicacao e de stack.
 * `size="sm"` e a etiqueta da linha da Home e do detalhe de projeto
 * (`Home.dc.html:83`, `Projetos.dc.html:76`).
 * `size="md"` e a da pagina de detalhe de solucao (`Solucoes.dc.html:56`).
 */

interface TagListProps {
  items: readonly string[];
  size?: "sm" | "md";
  className?: string;
}

export function TagList({ items, size = "sm", className = "" }: TagListProps) {
  const isSmall = size === "sm";

  return (
    <div
      className={`flex flex-wrap content-start ${isSmall ? "gap-2" : "gap-2.5"} ${className}`}
    >
      {items.map((item) => (
        <span
          key={item}
          className={
            isSmall
              ? "rounded-chip border border-line bg-neutral-25 px-3 py-1.5 text-[13px] text-ink2"
              : "rounded-chip border border-line bg-surface px-3.5 py-2 text-[14px] text-ink"
          }
        >
          {item}
        </span>
      ))}
    </div>
  );
}
