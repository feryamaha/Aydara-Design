"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { RevealGroup, RevealItem } from "@/components/shared/Reveal";
import { Icon } from "@/scripts/Icon";
import { useDeferredMedia } from "@/hooks/shared/useDeferredMedia.hook";
import { useMagnetic } from "@/hooks/shared/useMagnetic.hook";
import { useParallax } from "@/hooks/shared/useParallax.hook";
import { heroContent } from "@/data";

/**
 * Cartao escuro de abertura, medidas de
 * `claude-design-nova-ui-aydara/Home.dc.html:31-59`.
 *
 * Camadas, de baixo para cima: video em loop, trama diagonal, veu em gradiente, conteudo.
 * O prototipo desenha apenas a trama, como substituto do video; o pedido do Fernando
 * manda manter `movie-2.mp4`, e as duas coisas convivem (SPEC_002 R-C5).
 *
 * O video e decorativo: `aria-hidden`, sem som, sem controle, e some para quem pediu
 * menos movimento atraves da consulta de midia na propria marcacao.
 */

export function Hero() {
  const magnetic = useMagnetic<HTMLButtonElement>();
  // o video caminha mais devagar que a pagina, dando profundidade ao bloco
  const parallax = useParallax<HTMLDivElement>(70);
  /*
    O reel tem 35.432.155 bytes. Montado no primeiro render, ele disputava banda e thread
    principal durante a hidratacao da home, que era a lentidao relatada pelo Fernando em
    05/08/2026. `useDeferredMedia` monta o video assim que a pagina fica ociosa, e nao o
    monta quando a rede ou a preferencia do usuario nao comportam o download.
  */
  const mostrarVideo = useDeferredMedia();

  return (
    <section className="bg-base p-2 pb-0">
      <div
        ref={parallax.ref}
        className="relative mx-auto flex min-h-hero max-w-containerLarge @UltraWide:max-w-containerXLarge flex-col justify-between gap-14 overflow-hidden rounded-card bg-black px-[5%] pb-10 pt-12"
      >
        {/*
          Fundo do bloco enquanto o reel nao entra, e definitivo em rede fraca ou com
          economia de dado ligada: o hero nunca fica vazio esperando 35 MB.
        */}
        <div aria-hidden="true" className="absolute inset-0 bg-black" />

        {mostrarVideo ? (
          <motion.video
            style={{ y: parallax.y }}
            /*
              Sem `motion-reduce:hidden`: o video de fundo e conteudo de marca, nao
              enfeite. Com aquela classe, qualquer maquina com "reduzir movimento" ligado
              recebia `display:none` e o banner ficava sem o reel, que foi exatamente o que
              aconteceu na maquina do Fernando. O que responde a preferencia de movimento e
              o parallax, neutralizado pelo `MotionConfig`.
            */
            className="absolute inset-0 h-[118%] w-full object-cover"
            src={heroContent.video.src}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />
        ) : null}
        {/*
          Mascara escura sobre o video, calibrada para o video CONTINUAR VISIVEL.
          A versao anterior somava tinta chapada de 55% com a trama e o veu, e o resultado
          era uma parede preta que escondia o reel.
          Agora sao duas camadas apenas:
            1. gradiente diagonal, denso onde o texto e o cartao se apoiam (esquerda e pe)
               e quase transparente no canto superior direito, onde o video aparece;
            2. trama diagonal da marca em opacidade baixa, so para dar textura.
        */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/15"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-hero-weave opacity-15" />
        {/* reforco no pe, onde ficam a linha de localizacao e a base do titulo */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
        />

        <RevealGroup className="relative flex flex-col justify-between gap-14">
          <RevealItem>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
              {heroContent.eyebrow}
            </p>
          </RevealItem>

          <div className="flex flex-col gap-10 @tablet:flex-row @tablet:items-end @tablet:justify-between">
            <div className="flex max-w-[760px] flex-col gap-7">
              <RevealItem>
                <h1 className="text-fluid-hero font-bold text-neutral-50">
                  {heroContent.titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h1>
              </RevealItem>

              <RevealItem>
                <div aria-hidden="true" className="h-px w-full bg-hero-rule" />
              </RevealItem>

              <RevealItem>
                <p className="max-w-[58ch] text-[18px] leading-[1.55] tracking-[-0.01em] text-neutral-50/70">
                  {heroContent.lead}
                </p>
              </RevealItem>
            </div>

            <RevealItem className="@tablet:min-w-[320px]">
              <div className="flex max-w-[340px] flex-col gap-4 rounded-card bg-neutral-25 p-7">
                <p className="text-[14px] font-medium leading-[1.5] text-ink/80">
                  {heroContent.cardText}
                </p>
                <Button
                  variant="pill"
                  size="default"
                  href={heroContent.cta.href}
                  className="w-full px-5 py-3.5 text-[15px] transition-transform duration-150"
                  onMouseMove={magnetic.onMouseMove}
                  onMouseLeave={magnetic.onMouseLeave}
                >
                  {heroContent.cta.label}
                  <Icon name="iconArrowRight" size={18} aria-hidden="true" />
                </Button>
              </div>
            </RevealItem>
          </div>

          <RevealItem>
            <p className="text-right font-mono text-[11px] text-white/35">
              {heroContent.place}
            </p>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
