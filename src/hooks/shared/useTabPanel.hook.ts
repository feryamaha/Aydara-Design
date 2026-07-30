"use client";

import { useCallback, useState } from "react";
import type { KeyboardEvent } from "react";

/**
 * Estado e navegacao por teclado de um conjunto de abas.
 *
 * O padrao WAI-ARIA de `tablist` exige seta esquerda e direita circulando entre as abas,
 * mais Home e End. `Tab.tsx`, copiado do Dashboard DentalUNI, resolve a aparencia; a
 * orquestracao fica aqui, fora da UI, como manda a convencao de UI separation.
 */

export interface TabPanelControl<T extends string> {
  active: T;
  isActive: (value: T) => boolean;
  select: (value: T) => void;
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

export function useTabPanel<T extends string>(
  values: readonly T[],
  initial?: T
): TabPanelControl<T> {
  const [active, setActive] = useState<T>(initial ?? (values[0] as T));

  const select = useCallback((value: T) => setActive(value), []);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      const current = values.indexOf(active);
      if (current === -1) return;

      let next = -1;
      if (event.key === "ArrowRight") next = (current + 1) % values.length;
      if (event.key === "ArrowLeft") next = (current - 1 + values.length) % values.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = values.length - 1;

      if (next === -1) return;
      event.preventDefault();
      const value = values[next];
      if (value !== undefined) setActive(value);
    },
    [active, values]
  );

  const isActive = useCallback((value: T) => value === active, [active]);

  return { active, isActive, select, onKeyDown };
}
