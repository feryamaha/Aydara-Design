"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Ponto unico onde a politica de movimento do site e definida.
 *
 * `reducedMotion="never"`, por ordem do Fernando em 30/07/2026: com `"user"`, o Framer
 * descartava toda transformacao quando o sistema tinha "reduzir movimento" ligado, e o
 * site inteiro ficava so com fade. Foi exatamente o sintoma relatado, "estou rolando o
 * site e nao vejo nenhuma animacao".
 *
 * Neste site a revelacao no scroll nao e enfeite: e a demonstracao do que o estudio
 * entrega, e o portfolio em tempo real. Por isso ela toca sempre.
 *
 * A regra de `prefers-reduced-motion` em `globals.css` continua valendo para tudo que e
 * transicao de CSS, que e a maior parte dos hovers.
 */

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="never">{children}</MotionConfig>;
}
