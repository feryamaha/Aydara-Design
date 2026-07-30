"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Ponto unico onde a preferencia de movimento do sistema e tratada.
 *
 * `reducedMotion="user"` faz o Framer descartar as animacoes de transformacao (o
 * deslocamento de 22px da revelacao) e preservar as de opacidade quando a pessoa pediu
 * menos movimento. A vantagem sobre ramificar variantes dentro dos hooks e que a
 * marcacao do servidor e do cliente permanece identica: a ramificacao anterior gerava
 * erro de hidratacao, porque `useReducedMotion()` so tem resposta no cliente.
 */

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
