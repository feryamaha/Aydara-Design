"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Revelacao por scroll.
 *
 * O espelho visual nao declara nenhuma transicao nem animacao em CSS: a varredura
 * encontrou 0 delas. O movimento dele vem de JS, e a assinatura ficou no DOM,
 * `willChange: transform` em 65 elementos e matrizes `translateY(10px)` e
 * `translateY(20px)` em 70. Ou seja, o elemento nasce deslocado no eixo Y e sobe
 * ao entrar na viewport.
 *
 * Aqui isso e reproduzido com IntersectionObserver puro, sem biblioteca de
 * animacao, porque kit pesado e proibido pelo perfil do repo. O respeito a
 * `prefers-reduced-motion` vive em globals.css e neutraliza tudo isto.
 */

type RevealAs = "div" | "section" | "article" | "header" | "li" | "span";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** deslocamento inicial no eixo Y, em px. Medido no espelho: 10 a 20 */
  offset?: 10 | 20;
  /** atraso em cascata, em ms */
  delay?: number;
  as?: RevealAs;
}

export function Reveal({
  children,
  className,
  offset = 20,
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const alvo = ref.current;
    if (!alvo) return;

    // Sem suporte a IntersectionObserver, o conteudo aparece sem movimento.
    if (typeof IntersectionObserver === "undefined") {
      setVisivel(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            setVisivel(true);
            observer.unobserve(entrada.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
    );

    observer.observe(alvo);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-reveal={visivel ? "visivel" : "oculto"}
      style={
        {
          "--reveal-offset": `${offset}px`,
          "--reveal-delay": `${delay}ms`,
        } as React.CSSProperties
      }
      className={cn("reveal", className)}
    >
      {children}
    </Tag>
  );
}
