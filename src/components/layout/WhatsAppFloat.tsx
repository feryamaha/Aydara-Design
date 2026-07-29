"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site-config";
import { Icon } from "@/scripts/Icon";

/**
 * Botao flutuante de WhatsApp.
 * - Arrastavel (mouse + touch)
 * - Reabre a cada novo carregamento de pagina (estado em memoria, nao localStorage)
 */
export function WhatsAppFloat() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const startRef = useRef({ x: 0, y: 0, posX: 0, posY: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const margin = 24;
    const x = window.innerWidth - 64 - margin;
    const y = window.innerHeight - 64 - margin;
    setPos({ x, y });
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    setDragging(true);
    setHasMoved(false);
    startRef.current = {
      x: e.clientX,
      y: e.clientY,
      posX: pos.x,
      posY: pos.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - startRef.current.x;
    const dy = e.clientY - startRef.current.y;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      setHasMoved(true);
    }
    const newX = startRef.current.posX + dx;
    const newY = startRef.current.posY + dy;
    const clampedX = Math.max(0, Math.min(newX, window.innerWidth - 64));
    const clampedY = Math.max(0, Math.min(newY, window.innerHeight - 64));
    setPos({ x: clampedX, y: clampedY });
  };

  const onPointerUp = (e: React.PointerEvent) => {
    setDragging(false);
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
  };

  const href = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  return (
    <div
      ref={containerRef}
      className="fixed z-[60] select-none"
      style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
    >
      <div className="relative flex h-14 w-14 items-center justify-center">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onClick={(e) => {
            if (hasMoved) {
              e.preventDefault();
              setHasMoved(false);
            }
          }}
          className={`flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-ink text-white shadow-lg transition-shadow hover:shadow-xl ${
            dragging ? "scale-110" : ""
          }`}
          style={{ touchAction: "none" }}
        >
          <Icon name="iconWhatsapp" className="h-7 w-7" />
        </a>
      </div>
    </div>
  );
}
