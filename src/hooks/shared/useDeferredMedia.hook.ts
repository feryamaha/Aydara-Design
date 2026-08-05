"use client";

import { useEffect, useState } from "react";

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

    const timer = window.setTimeout(montar, IDLE_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return ready;
}
