"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Tela de carga: 5 segundos no total.
 *
 * O modal abre sobre fundo preto, a logo da Aydara surge gradualmente
 * (fade-in suave de 0 a 100% de opacidade), permanece visivel por um
 * momento e entao o overlay recolhe suavemente para cima.
 */

const DURACAO_TOTAL_MS = 3000;
const DURACAO_FADE_MS = 2000;
const DURACAO_RECOLHIMENTO_MS = 900;
const FECHAR_EM_MS = DURACAO_TOTAL_MS - DURACAO_RECOLHIMENTO_MS;

export function Preloader() {
  const [aberto, setAberto] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setAberto(false);
      document.body.style.overflow = "";
    }, FECHAR_EM_MS);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {aberto ? (
        <motion.div
          key="preloader"
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: DURACAO_RECOLHIMENTO_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: DURACAO_FADE_MS / 1000, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src="/assets/img/brand-logo-white.png"
              alt=""
              width={330}
              height={170}
              priority
              className="h-24 w-auto @tablet:h-32"
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
