/**
 * Lista de itens, separada por linha de 1px.
 *
 * O marcador **nao** e mais o `iconCheck` gerado: aquele SVG e um tique de traco fino em
 * 24x24 reduzido para 18px, que ficava frouxo e sujo ao lado do texto. No lugar entra um
 * losango de 7px, que e a propria forma do simbolo da marca, na cor de acento. Marcador
 * geometrico solido le melhor em corpo pequeno e amarra a lista a identidade.
 *
 * `tone="dark"` e a dos diferenciais sobre fundo escuro (`Home.dc.html:125-130`). La o
 * acento vai para `primary-300`, porque com a paleta nova um `primary-500` quase preto
 * desapareceria no fundo.
 */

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
              isDark ? "bg-primary-300" : "bg-primary-600"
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
