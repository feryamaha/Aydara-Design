import type { SectionHeading } from "@/types";

/**
 * Cabecalho de secao: etiqueta mono, titulo e subtitulo opcional.
 * Medidas de `claude-design-nova-ui-aydara/Home.dc.html:64-67,97-101,138-142`.
 *
 * `tone="dark"` inverte as cores para os blocos de fundo `black`.
 *
 * Observacao de token: `#FAF8F5` entra como `neutral-50`, e nao pelo alias `base`,
 * porque `text-base` ja e o tamanho de fonte base do config. O valor hexadecimal e o
 * mesmo.
 */

interface SectionHeaderProps {
  heading: SectionHeading;
  tone?: "light" | "dark";
  className?: string;
  /** largura maxima do bloco de texto, como no prototipo */
  maxWidthClass?: string;
}

export function SectionHeader({
  heading,
  tone = "light",
  className = "",
  maxWidthClass = "max-w-[640px]",
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <div className={`flex flex-col gap-4 ${maxWidthClass} ${className}`}>
      {heading.eyebrow ? (
        <p
          className={`font-mono text-[12px] uppercase tracking-[0.1em] ${
            isDark ? "text-neutral-50/50" : "text-ink2"
          }`}
        >
          {heading.eyebrow}
        </p>
      ) : null}

      <h2
        className={`text-fluid-section font-bold ${
          isDark ? "text-neutral-50" : "text-ink"
        }`}
      >
        {heading.title}
      </h2>

      {heading.subtitle ? (
        <p
          className={`text-[18px] leading-[1.5] ${
            isDark ? "text-neutral-50/65" : "text-ink2"
          }`}
        >
          {heading.subtitle}
        </p>
      ) : null}
    </div>
  );
}
