"use client";

import { useEffect, useState } from "react";

/**
 * Header que respira: 84px em repouso, 64px depois do limiar.
 * Limiar de 24px medido em `claude-design-nova-ui-aydara/Header.dc.html:62`.
 * Listener passivo, e o estado so muda quando cruza o limiar, nao a cada pixel.
 */

const THRESHOLD = 24;

export function useHeaderScroll(threshold: number = THRESHOLD): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
