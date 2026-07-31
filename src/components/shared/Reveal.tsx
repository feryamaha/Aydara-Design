"use client";

import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

/**
 * Revelacao no scroll de TODAS as dobras do site, em Framer Motion.
 *
 * Escolha registrada em 30/07/2026, por ordem do Fernando de usar o que for melhor:
 * o AOS foi instalado, medido e removido. Framer venceu por quatro motivos verificados
 * neste projeto:
 *   1. ja era dependencia e ja move as abas, o parallax do hero e o filtro de projetos;
 *   2. nao precisa de `refreshHard` a cada troca de rota do App Router;
 *   3. o escalonamento e nativo (`staggerChildren`), enquanto no AOS o atraso tem de ser
 *      declarado item a item;
 *   4. `MotionConfig reducedMotion="user"` resolve a preferencia de movimento sem regra
 *      de CSS por cima da biblioteca.
 *
 * A API destes componentes nao mudou: `preset`, `delay` e `stagger` continuam iguais, o
 * que manteve todas as paginas funcionando sem edicao.
 */

export type RevealPreset = "rise" | "blur" | "scale" | "mask" | "fade";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PRESETS: Record<RevealPreset, Variants> = {
  /**
   * Padrao das dobras. Deslocamento de 64px, nao 24: a versao anterior era tao curta
   * que, rolando, o movimento nao era perceptivel, que foi a reclamacao do Fernando.
   */
  rise: {
    hidden: { opacity: 0, y: 64 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  },
  /** bloco de texto denso: sobe de mais longe, com desfoque forte que limpa na chegada */
  blur: {
    hidden: { opacity: 0, y: 72, filter: "blur(14px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1, ease: EASE },
    },
  },
  /** cartao e midia: entra menor e mais baixo, para o crescimento ser visivel */
  scale: {
    hidden: { opacity: 0, y: 56, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.95, ease: EASE },
    },
  },
  /** linha de titulo, sobe de dentro de um recorte */
  mask: {
    hidden: { y: "115%" },
    visible: { y: "0%", transition: { duration: 1, ease: EASE } },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1, ease: EASE } },
  },
};

const VIEWPORT = { once: true, amount: 0.2, margin: "0px 0px -80px 0px" } as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  preset?: RevealPreset;
  /** atraso em segundos, injetado pelo `RevealGroup` no escalonamento */
  delay?: number;
  /** passo do escalonamento entre os filhos, em segundos */
  stagger?: number;
}

function withDelay(variants: Variants, delay: number): Variants {
  if (!delay) return variants;
  const visible = variants.visible as Record<string, unknown>;
  const transition = (visible.transition ?? {}) as Record<string, unknown>;
  return {
    ...variants,
    visible: { ...visible, transition: { ...transition, delay } },
  };
}

/** Elemento unico, dispara por conta propria ao entrar na viewport. */
export function Reveal({ children, className, preset = "rise", delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={withDelay(PRESETS[preset], delay)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

/**
 * Filho de um `RevealGroup`. Nao declara `initial` nem `whileInView`: o Framer propaga o
 * estado do pai para os motion filhos, e declarar de novo faria cada item disparar
 * sozinho, matando o escalonamento.
 */
export function RevealItem({ children, className, preset = "rise" }: RevealProps) {
  return (
    <motion.div className={className} variants={PRESETS[preset]}>
      {children}
    </motion.div>
  );
}

/**
 * Container da dobra. Dispara ao entrar na viewport e escalona os filhos.
 *
 * Filhos que nao sao `RevealItem` (um `div` de grid, por exemplo) recebem o preset por
 * clonagem, sem no extra no DOM: envolver quebraria os grids, porque os itens precisam
 * continuar sendo filhos diretos do container.
 */
export function RevealGroup({
  children,
  className,
  preset = "rise",
  stagger = 0.14,
  delay = 0,
}: RevealProps) {
  const filhos = Children.map(children, (filho) => {
    if (!isValidElement(filho)) return filho;
    const props = filho.props as Partial<RevealProps>;
    if (props.preset !== undefined) return filho;
    return cloneElement(filho as React.ReactElement<Partial<RevealProps>>, { preset });
  });

  return (
    <motion.div
      className={className}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {filhos}
    </motion.div>
  );
}

interface RevealLinesProps {
  lines: readonly string[];
  className?: string;
  as?: "h1" | "h2";
}

/** Titulo revelado por mascara: cada linha sobe de dentro de um recorte. */
export function RevealLines({ lines, className = "", as = "h2" }: RevealLinesProps) {
  const Tag = as === "h1" ? motion.h1 : motion.h2;

  return (
    <Tag
      className={className}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden pb-[0.06em]">
          <motion.span className="block" variants={PRESETS.mask}>
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
