"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";

const TargetCursor = dynamic(() => import("@/components/reactbits/TargetCursor"), {
  ssr: false,
});

const ALVOS = "input, textarea, select, button, [role='button']";

export function ContactCursor() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;

    const marcar = () => {
      for (const el of document.querySelectorAll(ALVOS)) {
        el.classList.add("cursor-target");
      }
    };

    marcar();
    const observer = new MutationObserver(marcar);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <TargetCursor
      targetSelector=".cursor-target"
      cursorColor="#2A5CAB"
      cursorColorOnTarget="#2C7A73"
      spinDuration={3}
      hoverDuration={0.22}
      hideDefaultCursor={false}
      parallaxOn
    />
  );
}
