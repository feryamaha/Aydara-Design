"use client";

import { useCallback } from "react";
import type { MouseEvent } from "react";

const FACTOR_X = 0.25;
const FACTOR_Y = 0.35;

export interface MagneticHandlers<T extends HTMLElement> {
  onMouseMove: (event: MouseEvent<T>) => void;
  onMouseLeave: (event: MouseEvent<T>) => void;
}

export function useMagnetic<T extends HTMLElement = HTMLElement>(): MagneticHandlers<T> {
  const onMouseMove = useCallback((event: MouseEvent<T>) => {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * FACTOR_X;
    const y = (event.clientY - rect.top - rect.height / 2) * FACTOR_Y;
    node.style.transform = `translate(${x}px, ${y}px)`;
  }, []);

  const onMouseLeave = useCallback((event: MouseEvent<T>) => {
    event.currentTarget.style.transform = "translate(0, 0)";
  }, []);

  return { onMouseMove, onMouseLeave };
}
