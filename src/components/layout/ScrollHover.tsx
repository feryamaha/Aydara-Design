"use client";

import { useEffect } from "react";

const SELETOR = ".group, [data-scroll-hover-target]";
const FAIXA = "-42% 0px -42% 0px";

export function ScrollHover() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: none)").matches) return;

    const observados = new WeakSet<Element>();

    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            entrada.target.setAttribute("data-scroll-hover", "on");
          } else {
            entrada.target.removeAttribute("data-scroll-hover");
          }
        }
      },
      { rootMargin: FAIXA, threshold: 0 }
    );

    const registrar = (raiz: ParentNode) => {
      for (const el of raiz.querySelectorAll(SELETOR)) {
        if (observados.has(el)) continue;
        observados.add(el);
        observer.observe(el);
      }
    };

    registrar(document);

    const mutations = new MutationObserver((lista) => {
      for (const m of lista) {
        for (const no of m.addedNodes) {
          if (no.nodeType !== Node.ELEMENT_NODE) continue;
          const el = no as Element;
          if (el.matches(SELETOR) && !observados.has(el)) {
            observados.add(el);
            observer.observe(el);
          }
          registrar(el);
        }
      }
    });

    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      for (const el of document.querySelectorAll("[data-scroll-hover]")) {
        el.removeAttribute("data-scroll-hover");
      }
    };
  }, []);

  return null;
}
