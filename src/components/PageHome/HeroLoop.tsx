"use client";

import { useEffect, useRef } from "react";

/**
 * Elemento visual fluido em loop continuo do banner.
 *
 * Campo de anéis concentricos deformados que giram e respiram sem parar,
 * desenhados em canvas. E autoral e abstrato: geometria pura, na linguagem da
 * marca, sem figuracao.
 *
 * Custo: um canvas, sem textura e sem biblioteca de render, para nao estourar
 * o orcamento de JS da home. Para em `prefers-reduced-motion` e quando a aba
 * perde visibilidade.
 */

interface HeroLoopProps {
  className?: string;
  /** cor do traco; aceita qualquer valor CSS */
  stroke?: string;
}

export function HeroLoop({
  className,
  stroke = "rgba(250,248,245,0.55)",
}: HeroLoopProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let largura = 0;
    let altura = 0;
    let frame = 0;
    let t = 0;

    const redimensionar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      largura = rect.width;
      altura = rect.height;
      canvas.width = Math.floor(largura * dpr);
      canvas.height = Math.floor(altura * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const desenhar = () => {
      ctx.clearRect(0, 0, largura, altura);

      const cx = largura * 0.5;
      const cy = altura * 0.5;
      const raioBase = Math.min(largura, altura) * 0.13;
      const aneis = 13;

      ctx.lineWidth = 1;

      for (let i = 0; i < aneis; i += 1) {
        const p = i / aneis;
        const raio = raioBase + p * Math.min(largura, altura) * 0.42;

        ctx.beginPath();
        ctx.globalAlpha = 0.16 + (1 - p) * 0.5;
        ctx.strokeStyle = stroke;

        const passos = 96;
        for (let s = 0; s <= passos; s += 1) {
          const a = (s / passos) * Math.PI * 2;

          // deformacao: duas ondas defasadas por anel, girando devagar
          const onda =
            Math.sin(a * 3 + t * 0.6 + p * 5.2) * (10 + p * 26) +
            Math.cos(a * 2 - t * 0.42 + p * 3.1) * (6 + p * 14);

          const r = raio + onda;
          const x = cx + Math.cos(a) * r * 1.18;
          const y = cy + Math.sin(a) * r * 0.72;

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.closePath();
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    const laco = () => {
      t += 0.006;
      desenhar();
      frame = requestAnimationFrame(laco);
    };

    redimensionar();

    if (reduzido) {
      desenhar();
    } else {
      frame = requestAnimationFrame(laco);
    }

    const aoRedimensionar = () => {
      redimensionar();
      if (reduzido) desenhar();
    };

    const aoTrocarVisibilidade = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
      } else if (!reduzido) {
        frame = requestAnimationFrame(laco);
      }
    };

    window.addEventListener("resize", aoRedimensionar);
    document.addEventListener("visibilitychange", aoTrocarVisibilidade);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", aoRedimensionar);
      document.removeEventListener("visibilitychange", aoTrocarVisibilidade);
    };
  }, [stroke]);

  // aria-hidden vive no wrapper: canvas e focavel em alguns agentes, e o
  // Biome recusa aria-hidden direto num elemento potencialmente focavel.
  return (
    <div aria-hidden="true" className={className}>
      <canvas ref={canvasRef} tabIndex={-1} className="block h-full w-full max-w-full" />
    </div>
  );
}
