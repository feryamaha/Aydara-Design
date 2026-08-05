"use client";

import { useEffect, useState } from "react";

/**
 * Adia a montagem de midia pesada ate a pagina estar ociosa, e desiste dela quando a rede
 * ou a preferencia do usuario nao comportam o download.
 *
 * **Motivo medido (05/08/2026):** `public/assets/movie/movie-2.mp4`, o reel de fundo do
 * hero, tem 35.432.155 bytes. Montado direto no primeiro render com `autoPlay`, ele disputa
 * banda e thread principal exatamente durante a hidratacao da home, que e a reclamacao de
 * lentidao no carregamento. Adiar a montagem tira esses 35 MB do caminho critico sem
 * remover o video da pagina.
 *
 * Tres guardas, nesta ordem:
 *   1. `prefers-reduced-data`: quem pediu economia de dado nao recebe o video;
 *   2. `navigator.connection.saveData` e conexao 2g: mesma decisao, pelo lado da rede;
 *   3. `requestIdleCallback`: em rede normal, monta assim que a thread principal folga.
 *
 * O `timeout` do idle garante que a montagem aconteca mesmo numa pagina que nunca fica
 * completamente ociosa.
 */

interface NetworkInformation {
  saveData?: boolean;
  effectiveType?: string;
}

const IDLE_TIMEOUT_MS = 2000;

export function useDeferredMedia(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-data: reduce)").matches) return;

    const connection = (navigator as Navigator & { connection?: NetworkInformation })
      .connection;
    if (connection?.saveData) return;
    if (connection?.effectiveType === "2g" || connection?.effectiveType === "slow-2g") {
      return;
    }

    const montar = () => setReady(true);

    const idle = (
      window as Window & {
        requestIdleCallback?: (
          callback: () => void,
          options?: { timeout: number }
        ) => number;
      }
    ).requestIdleCallback;

    if (typeof idle === "function") {
      const id = idle(montar, { timeout: IDLE_TIMEOUT_MS });
      return () => {
        (
          window as Window & { cancelIdleCallback?: (handle: number) => void }
        ).cancelIdleCallback?.(id);
      };
    }

    // Safari ainda nao tem requestIdleCallback: o temporizador cobre o mesmo papel
    const timer = window.setTimeout(montar, IDLE_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return ready;
}
