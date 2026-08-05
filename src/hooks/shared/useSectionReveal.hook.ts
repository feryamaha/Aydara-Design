"use client";

import type { Variants } from "framer-motion";

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];
const DURATION = 0.7;
const STAGGER = 0.09;

export type RevealPreset = "rise" | "blur" | "scale" | "mask" | "fade";

export interface SectionRevealResult {
  container: Variants;

  item: Variants;
  initial: "hidden";
  whileInView: "visible";
  viewport: { once: true; amount: number };
}

const PRESETS: Record<RevealPreset, Variants> = {
  rise: {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION, ease: EASE_EDITORIAL },
    },
  },

  blur: {
    hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: EASE_EDITORIAL },
    },
  },

  scale: {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: EASE_EDITORIAL },
    },
  },

  mask: {
    hidden: { y: "110%" },
    visible: {
      y: "0%",
      transition: { duration: 0.9, ease: EASE_EDITORIAL },
    },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.9, ease: EASE_EDITORIAL } },
  },
};

export function useSectionReveal(
  preset: RevealPreset = "rise",
  stagger: number = STAGGER
): SectionRevealResult {
  return {
    container: {
      hidden: {},
      visible: {
        transition: { staggerChildren: stagger },
      },
    },
    item: PRESETS[preset],
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.15 },
  };
}
