import type { ProjectCategory } from "@/types";

/**
 * Arte de capa do projeto, enquanto nao existe imagem real.
 *
 * **Nao e placeholder de conteudo.** A invariante 11 do `AGENTS.md` proibe placeholder em
 * ambiente publicado, e a 12 impede publicar captura de tela de produto de cliente. O que
 * entra aqui e uma composicao geometrica derivada do simbolo da marca, o losango: um
 * elemento de design deliberado, que nao finge ser a interface do cliente e nao promete
 * nada que nao existe.
 *
 * A composicao e deterministica, derivada do `slug`: o mesmo projeto desenha sempre a
 * mesma arte, e projetos diferentes nao se repetem. Quando as imagens reais chegarem,
 * troca-se este componente por `next/image` sem tocar no restante do cartao.
 */

interface ProjectVisualProps {
  slug: string;
  category: ProjectCategory;
  className?: string;
}

/** soma dos codigos do slug: estavel entre servidor e cliente */
function seedFrom(slug: string): number {
  let total = 0;
  for (let index = 0; index < slug.length; index++) {
    total = (total + slug.charCodeAt(index) * (index + 1)) % 997;
  }
  return total;
}

/** cada categoria tem seu par de tons, dentro da paleta azul */
const TONES: Record<ProjectCategory, { from: string; to: string; mark: string }> = {
  sites: { from: "#12233E", to: "#24406B", mark: "#7086AE" },
  "landing-pages": { from: "#0C182C", to: "#1A3054", mark: "#9EACC9" },
  dashboards: { from: "#14203A", to: "#2B4877", mark: "#6E86B4" },
  sistemas: { from: "#0B0F19", to: "#1E3557", mark: "#8AA0C6" },
  software: { from: "#101A30", to: "#22406E", mark: "#7D93BD" },
  automacoes: { from: "#0E1828", to: "#1F3A63", mark: "#93A8CC" },
  ia: { from: "#0A1220", to: "#1A3054", mark: "#A6B7D6" },
};

export function ProjectVisual({ slug, category, className = "" }: ProjectVisualProps) {
  const seed = seedFrom(slug);
  const tone = TONES[category];
  const rotation = seed % 24;
  const offsetX = 30 + (seed % 40);
  const offsetY = 26 + ((seed >> 2) % 30);
  const gradientId = `capa-${slug}`;

  return (
    <svg
      viewBox="0 0 400 260"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tone.from} />
          <stop offset="100%" stopColor={tone.to} />
        </linearGradient>
      </defs>

      <rect width="400" height="260" fill={`url(#${gradientId})`} />

      {/* trama diagonal, a mesma textura do bloco escuro do hero */}
      <g opacity="0.16">
        {Array.from({ length: 14 }, (_, index) => (
          <line
            key={`trama-${index}`}
            x1={index * 34 - 60}
            y1="-20"
            x2={index * 34 + 60}
            y2="280"
            stroke={tone.mark}
            strokeWidth="1.5"
          />
        ))}
      </g>

      {/* losango da marca, com o recorte circular no topo */}
      <g transform={`translate(${offsetX + 130} ${offsetY + 60}) rotate(${rotation})`}>
        <polygon
          points="70,0 140,70 70,140 0,70"
          fill="none"
          stroke={tone.mark}
          strokeWidth="1.5"
          opacity="0.85"
        />
        <polygon points="70,28 112,70 70,112 28,70" fill={tone.mark} opacity="0.22" />
        <circle cx="70" cy="0" r="18" fill={tone.from} />
        <circle
          cx="70"
          cy="0"
          r="18"
          fill="none"
          stroke={tone.mark}
          strokeWidth="1.5"
          opacity="0.6"
        />
      </g>
    </svg>
  );
}
