"use client";

import { useState } from "react";

/** Controle do acordeão do FAQ. Um item aberto por vez, colapsável. */
export function useFaqLogic(initialOpenId?: string) {
  const [openId, setOpenId] = useState<string | null>(initialOpenId ?? null);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const isOpen = (id: string) => openId === id;

  return { openId, toggle, isOpen };
}
