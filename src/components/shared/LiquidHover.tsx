"use client";

import dynamic from "next/dynamic";

const LiquidEther = dynamic(() => import("@/components/reactbits/LiquidEther"), {
  ssr: false,
});

const CORES = ["#2A5CAB", "#2C7A73", "#7FA3DC"];

export function LiquidHover({
  ativo,
  raio = "rounded-2xl",
}: {
  ativo: boolean;
  raio?: string;
}) {
  if (!ativo) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden opacity-70 transition-opacity duration-500 ${raio}`}
    >
      <LiquidEther
        colors={CORES}
        mouseForce={14}
        cursorSize={80}
        resolution={0.35}
        dt={0.016}
        BFECC={false}
        iterationsPoisson={16}
        iterationsViscous={16}
        autoDemo={false}
        isBounce={false}
      />
    </div>
  );
}
