"use client";

import { useRef } from "react";
import { useScroll, useTransform, type MotionValue } from "framer-motion";

export interface ParallaxResult<T extends HTMLElement> {
  ref: React.RefObject<T | null>;
  y: MotionValue<number>;
}

export function useParallax<T extends HTMLElement = HTMLDivElement>(
  distance = 60
): ParallaxResult<T> {
  const ref = useRef<T>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return { ref, y };
}
