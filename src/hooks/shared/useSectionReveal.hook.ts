"use client";

import type { Variants } from "framer-motion";

/**
 * Sistema de revelacao por scroll.
 *
 * Base medida em `claude-design-nova-ui-aydara/Home.dc.html:278-282`: deslocamento de
 * 22px no eixo Y, 0,7s de duracao, curva cubic-bezier(0.16,1,0.3,1) e 90ms de incremento
 * por indice, disparando a 15% de intersecao e sem reverter.
 *
 * Os presets acima disso vieram da leitura do `insany.com.br` em 30/07/2026, que roda
 * Framer Motion mais Lenis: a entrada de cada bloco combina deslocamento com desfoque
 * curto e leve escala, e os titulos entram por mascara, revelando a linha de baixo para
 * cima. Nenhuma dependencia nova entra por isso: tudo sai do Framer Motion que ja existe
 * no projeto.
 *
 * As variantes sao **constantes**, iguais no servidor e no cliente. Ramificar aqui em
 * `useReducedMotion()` produzia erro de hidratacao real, observado no browser. A
 * preferencia de movimento e tratada por `MotionConfig reducedMotion="user"` em
 * `MotionProvider`.
 */

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];
const DURATION = 0.7;
const STAGGER = 0.09;

export type RevealPreset = "rise" | "blur" | "scale" | "mask" | "fade";

export interface SectionRevealResult {
  /** vai no elemento que envolve os filhos escalonados */
  container: Variants;
  /** vai em cada filho */
  item: Variants;
  initial: "hidden";
  whileInView: "visible";
  viewport: { once: true; amount: number };
}

const PRESETS: Record<RevealPreset, Variants> = {
  /** o padrao do prototipo: sobe 22px */
  rise: {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION, ease: EASE_EDITORIAL },
    },
  },
  /** sobe com desfoque curto, usado em bloco de texto denso */
  blur: {
    hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: EASE_EDITORIAL },
    },
  },
  /** cresce de 0.96, usado em cartao e midia */
  scale: {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: EASE_EDITORIAL },
    },
  },
  /**
   * Revelacao por mascara: a linha sobe de dentro de um recorte.
   * Exige `overflow-hidden` no elemento pai, como no titulo display.
   */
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
