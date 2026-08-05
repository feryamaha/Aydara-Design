"use client";

import { useCallback, useState } from "react";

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
