"use client";

import { useCallback } from "react";
import type { MouseEvent } from "react";

/**
 * Botao magnetico: o CTA segue o cursor num raio curto.
 *
 * Fatores medidos em `claude-design-nova-ui-aydara/Home.dc.html:284-292`: 0,25x da
 * distancia horizontal ao centro e 0,35x da vertical, com reset no `mouseleave`.
 *
 * O deslocamento e escrito direto em `style.transform` do proprio no, e nao por prop
 * `style` de React, para nao violar a regra de zero estilo inline (SPEC_002 R7).
 *
 * **Nao e desligado por `prefers-reduced-motion`.** O efeito responde ao ponteiro, nao
 * toca sozinho, e o prototipo tambem nao o condiciona: la o movimento reduzido apenas
 * encurta a duracao das transicoes, o que `globals.css` ja faz. Desligar o hook inteiro
 * anulava o botao magnetico em qualquer maquina com "reduzir movimento" ligado.
 */

const FACTOR_X = 0.25;
const FACTOR_Y = 0.35;

export interface MagneticHandlers<T extends HTMLElement> {
  onMouseMove: (event: MouseEvent<T>) => void;
  onMouseLeave: (event: MouseEvent<T>) => void;
}

export function useMagnetic<T extends HTMLElement = HTMLElement>(): MagneticHandlers<T> {
  const onMouseMove = useCallback((event: MouseEvent<T>) => {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * FACTOR_X;
    const y = (event.clientY - rect.top - rect.height / 2) * FACTOR_Y;
    node.style.transform = `translate(${x}px, ${y}px)`;
  }, []);

  const onMouseLeave = useCallback((event: MouseEvent<T>) => {
    event.currentTarget.style.transform = "translate(0, 0)";
  }, []);

  return { onMouseMove, onMouseLeave };
}
