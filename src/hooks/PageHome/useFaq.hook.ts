"use client";

import { useCallback, useState } from "react";

/**
 * Accordion do FAQ. Uma pergunta aberta por vez, a primeira aberta no carregamento,
 * e clicar na que esta aberta fecha tudo, exatamente como
 * `claude-design-nova-ui-aydara/Home.dc.html:358`.
 */

const NONE_OPEN = -1;

export interface FaqControl {
  openIndex: number;
  isOpen: (index: number) => boolean;
  toggle: (index: number) => void;
}

export function useFaq(initialIndex = 0): FaqControl {
  const [openIndex, setOpenIndex] = useState(initialIndex);

  const toggle = useCallback((index: number) => {
    setOpenIndex((current) => (current === index ? NONE_OPEN : index));
  }, []);

  const isOpen = useCallback((index: number) => openIndex === index, [openIndex]);

  return { openIndex, isOpen, toggle };
}
