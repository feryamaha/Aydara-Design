"use client";

import { useState } from "react";
import { LiquidHover } from "./LiquidHover";

interface LiquidSectionProps {
  children: React.ReactNode;
  className?: string;
  as?: "section" | "div";
  raio?: string;
}

export function LiquidSection({
  children,
  className = "",
  as: Tag = "section",
  raio = "rounded-none",
}: LiquidSectionProps) {
  const [fluido, setFluido] = useState(false);

  const ligar = () => {
    if (window.matchMedia("(hover: hover)").matches) setFluido(true);
  };

  return (
    <Tag
      className={`relative ${className}`}
      onMouseEnter={ligar}
      onMouseLeave={() => setFluido(false)}
    >
      <LiquidHover ativo={fluido} raio={raio} />
      <div className="relative">{children}</div>
    </Tag>
  );
}
