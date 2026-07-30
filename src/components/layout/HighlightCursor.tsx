"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cursor de destaque: ponto de 10px que segue o mouse e cresce para 34px sobre
 * elemento clicavel. Medidas de `claude-design-nova-ui-aydara/Home.dc.html:244-260`.
 *
 * So nao renderiza quando o ponteiro nao e fino (`pointer: fine`), ou seja em toque,
 * onde nao existe cursor para acompanhar.
 *
 * **`prefers-reduced-motion` nao remove o cursor.** O prototipo trata movimento reduzido
 * apenas encurtando duracao de transicao, e e o que se faz aqui: o ponto continua
 * seguindo o mouse, sem a transicao de crescimento. Remover o componente inteiro fazia o
 * efeito sumir por completo em qualquer maquina com "reduzir movimento" ligado.
 *
 * A posicao e escrita direto em `style.left` e `style.top` do no, dentro do listener,
 * e nao por estado de React: a cada movimento do mouse um `setState` provocaria
 * re-render da arvore inteira.
 */

const DOT_SIZE = 10;
const HOVER_SIZE = 64;
const LERP_FACTOR = 0.15;

export function HighlightCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: MouseEvent) => {
      const node = dotRef.current;
      if (!node) return;

      targetRef.current = { x: event.clientX, y: event.clientY };

      const target = event.target;
      const overInteractive =
        target instanceof Element && target.closest("a, button") !== null;

      if (overInteractive) {
        node.style.width = `${HOVER_SIZE}px`;
        node.style.height = `${HOVER_SIZE}px`;
        node.dataset.state = "over";
      } else {
        node.style.width = `${DOT_SIZE}px`;
        node.style.height = `${DOT_SIZE}px`;
        node.dataset.state = "idle";
      }
    };

    const animate = () => {
      const node = dotRef.current;
      if (node) {
        posRef.current.x += (targetRef.current.x - posRef.current.x) * LERP_FACTOR;
        posRef.current.y += (targetRef.current.y - posRef.current.y) * LERP_FACTOR;
        node.style.left = `${posRef.current.x}px`;
        node.style.top = `${posRef.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      data-state="idle"
      /*
        `primary-300` e o degrau que enxerga nos dois fundos: com a paleta nova, um azul
        `primary-500` quase preto sumiria sobre o bloco escuro do hero e do rodape.
      */
      className="pointer-events-none fixed left-0 top-0 z-[9999] h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-300 transition-[width,height,background-color] duration-200 data-[state=over]:bg-primary-300/20"
    />
  );
}
