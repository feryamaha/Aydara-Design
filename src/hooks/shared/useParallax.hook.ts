"use client";

import { useRef } from "react";
import { useScroll, useTransform, type MotionValue } from "framer-motion";

/**
 * Deslocamento suave ligado ao scroll, o efeito que da profundidade as secoes do
 * `insany.com.br`: a midia e o bloco de fundo caminham em velocidade diferente do texto.
 *
 * `distance` e o deslocamento total em pixels ao longo da travessia do elemento pela
 * viewport. Valor positivo faz o elemento subir mais devagar que a pagina.
 *
 * O `MotionConfig reducedMotion="user"` de `MotionProvider` neutraliza a transformacao
 * para quem pediu menos movimento.
 */

export interface ParallaxResult<T extends HTMLElement> {
  ref: React.RefObject<T | null>;
  y: MotionValue<number>;
}

export function useParallax<T extends HTMLElement = HTMLDivElement>(
  distance = 60
): ParallaxResult<T> {
  const ref = useRef<T>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return { ref, y };
}
