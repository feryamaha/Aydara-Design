"use client";

import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

export type RevealPreset = "rise" | "blur" | "scale" | "mask" | "fade";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PRESETS: Record<RevealPreset, Variants> = {
  rise: {
    hidden: { opacity: 0, y: 64 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  },

  blur: {
    hidden: { opacity: 0, y: 72, filter: "blur(14px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1, ease: EASE },
    },
  },

  scale: {
    hidden: { opacity: 0, y: 56, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.95, ease: EASE },
    },
  },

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

  delay?: number;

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

export function RevealItem({ children, className, preset = "rise" }: RevealProps) {
  return (
    <motion.div className={className} variants={PRESETS[preset]}>
      {children}
    </motion.div>
  );
}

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
