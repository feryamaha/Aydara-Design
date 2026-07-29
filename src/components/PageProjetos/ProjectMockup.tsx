import type { ServiceFront } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Mockup generico e didatico para o card de projeto.
 *
 * NAO representa a interface real de nenhum cliente. E um wireframe abstrato
 * que comunica o TIPO de entrega (portal com perfis, funil de conversao,
 * institucional por vertical, motor de dados), sem expor design de projeto
 * oficial, que exigiria autorizacao arquivada.
 *
 * Serve de lugar reservado ate as imagens reais entrarem: trocar e substituir
 * este componente por <Image> no ProjectCard, sem mexer no resto.
 */

interface ProjectMockupProps {
  front: ServiceFront;
  className?: string;
}

const TRACO = "currentColor";

function Janela({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <title>Representação esquemática do tipo de entrega</title>
      {/* moldura da janela */}
      <rect
        x="8"
        y="8"
        width="304"
        height="184"
        rx="8"
        stroke={TRACO}
        strokeWidth="1.25"
        opacity="0.45"
      />
      {/* barra superior */}
      <line
        x1="8"
        y1="30"
        x2="312"
        y2="30"
        stroke={TRACO}
        strokeWidth="1.25"
        opacity="0.45"
      />
      <circle cx="22" cy="19" r="2.5" fill={TRACO} opacity="0.5" />
      <circle cx="32" cy="19" r="2.5" fill={TRACO} opacity="0.3" />
      <circle cx="42" cy="19" r="2.5" fill={TRACO} opacity="0.3" />
      {children}
    </svg>
  );
}

/** portal autenticado: coluna de navegacao mais grade de widgets */
function Sistemas() {
  return (
    <Janela>
      <rect x="8" y="30" width="72" height="162" fill={TRACO} opacity="0.07" />
      {[46, 60, 74, 88, 102].map((y, i) => (
        <rect
          key={y}
          x="20"
          y={y}
          width={i === 0 ? 44 : 36}
          height="5"
          rx="2.5"
          fill={TRACO}
          opacity={i === 0 ? 0.55 : 0.28}
        />
      ))}
      {[
        [96, 46, 96, 40],
        [204, 46, 96, 40],
        [96, 98, 204, 34],
        [96, 144, 96, 34],
        [204, 144, 96, 34],
      ].map(([x, y, w, h]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={w}
          height={h}
          rx="5"
          stroke={TRACO}
          strokeWidth="1.25"
          opacity="0.4"
        />
      ))}
      <path
        d="M104 74 L124 62 L144 70 L164 54 L184 60"
        stroke={TRACO}
        strokeWidth="1.5"
        opacity="0.7"
      />
    </Janela>
  );
}

/** hotsite e institucional: hero, blocos e funil de conversao */
function Sites() {
  return (
    <Janela>
      <rect x="24" y="46" width="150" height="12" rx="3" fill={TRACO} opacity="0.55" />
      <rect x="24" y="66" width="112" height="7" rx="3" fill={TRACO} opacity="0.28" />
      <rect x="24" y="84" width="66" height="18" rx="9" fill={TRACO} opacity="0.6" />
      <rect
        x="200"
        y="44"
        width="96"
        height="62"
        rx="6"
        stroke={TRACO}
        strokeWidth="1.25"
        opacity="0.4"
      />
      {[124, 152].map((y) => (
        <rect
          key={y}
          x="24"
          y={y}
          width="272"
          height="1.25"
          fill={TRACO}
          opacity="0.25"
        />
      ))}
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={24 + i * 94}
          y="132"
          width="78"
          height="12"
          rx="3"
          fill={TRACO}
          opacity="0.22"
        />
      ))}
      <path
        d="M24 176 L296 176"
        stroke={TRACO}
        strokeWidth="1.25"
        opacity="0.3"
        strokeDasharray="4 5"
      />
    </Janela>
  );
}

/** modernizacao: antes e depois, com a linha de corte no meio */
function Modernizacao() {
  return (
    <Janela>
      <line
        x1="160"
        y1="30"
        x2="160"
        y2="192"
        stroke={TRACO}
        strokeWidth="1.25"
        opacity="0.5"
        strokeDasharray="5 5"
      />
      {[46, 62, 78, 94, 110, 126].map((y) => (
        <rect
          key={`a-${y}`}
          x="24"
          y={y}
          width={y % 3 === 0 ? 90 : 112}
          height="6"
          rx="1"
          fill={TRACO}
          opacity="0.18"
        />
      ))}
      {[
        [176, 46, 120, 30],
        [176, 84, 56, 30],
        [240, 84, 56, 30],
        [176, 122, 120, 30],
      ].map(([x, y, w, h]) => (
        <rect
          key={`b-${x}-${y}`}
          x={x}
          y={y}
          width={w}
          height={h}
          rx="5"
          stroke={TRACO}
          strokeWidth="1.25"
          opacity="0.55"
        />
      ))}
    </Janela>
  );
}

/** automacoes: fluxo de nos com ponto de revisao humana */
function Automacoes() {
  const nos: Array<[number, number]> = [
    [56, 110],
    [128, 72],
    [128, 148],
    [206, 110],
    [278, 110],
  ];
  return (
    <Janela>
      <path
        d="M56 110 L128 72 M56 110 L128 148 M128 72 L206 110 M128 148 L206 110 M206 110 L278 110"
        stroke={TRACO}
        strokeWidth="1.25"
        opacity="0.45"
      />
      {nos.map(([cx, cy], i) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={i === 3 ? 13 : 9}
          stroke={TRACO}
          strokeWidth="1.5"
          fill="none"
          opacity={i === 3 ? 0.85 : 0.5}
        />
      ))}
      {/* o no maior e a revisao humana antes da acao irreversivel */}
      <path
        d="M201 110 L205 114 L212 105"
        stroke={TRACO}
        strokeWidth="1.5"
        opacity="0.9"
      />
      <rect x="24" y="46" width="80" height="6" rx="3" fill={TRACO} opacity="0.3" />
    </Janela>
  );
}

const porFrente: Record<ServiceFront, () => React.JSX.Element> = {
  sistemas: Sistemas,
  sites: Sites,
  modernizacao: Modernizacao,
  automacoes: Automacoes,
};

export function ProjectMockup({ front, className }: ProjectMockupProps) {
  const Desenho = porFrente[front];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-soft border border-current/15 bg-current/[0.03]",
        className
      )}
    >
      <div className="aspect-[16/10] w-full p-1 transition-transform duration-500 ease-editorial group-hover:scale-[1.04]">
        <Desenho />
      </div>
    </div>
  );
}
