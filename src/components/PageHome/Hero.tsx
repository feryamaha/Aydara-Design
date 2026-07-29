"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { heroContent } from "@/data/PageHome/hero";
import { siteConfig } from "@/data/site-config";

const VIDEO_SRC = "/assets/movie/movie-2.mp4";
const VIDEO_PLAYBACK_RATE = 0.2;

/**
 * Banner inicial: bloco preto com video de fundo em loop continuo, mais entrada
 * escalonada das linhas do titulo. Para trocar o video, basta alterar VIDEO_SRC.
 * Para ajustar a velocidade, alterar VIDEO_PLAYBACK_RATE (0.25 a 1.0).
 */
export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const aplicarVelocidade = () => {
      video.playbackRate = VIDEO_PLAYBACK_RATE;
    };
    aplicarVelocidade();
    video.addEventListener("loadedmetadata", aplicarVelocidade);
    video.addEventListener("play", aplicarVelocidade);
    return () => {
      video.removeEventListener("loadedmetadata", aplicarVelocidade);
      video.removeEventListener("play", aplicarVelocidade);
    };
  }, []);

  return (
    <section id="hero" className="bg-base px-2 pt-2 @tablet:px-4 @tablet:pt-4">
      <div className="relative isolate overflow-hidden rounded-card bg-black py-8 text-white">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        {/* ofuscacao: gradiente da esquerda (texto) para a direita (video), mais escura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/50 via-black/65 to-black/45"
        />

        <Container>
          <div className="flex flex-col gap-10 @tablet:gap-14">
            <p
              className="hero-fade font-mono text-xs uppercase tracking-[0.18em] text-white/60"
              style={{ "--hero-step": 0 } as React.CSSProperties}
            >
              {siteConfig.brand} {siteConfig.descriptor}
            </p>

            <div className="flex flex-col gap-10 @tablet:flex-row @tablet:items-end @tablet:justify-between @tablet:gap-16">
              <div className="flex flex-col gap-8 @tablet:max-w-[62%]">
                <h1 className="TypographyH1 !text-white">
                  {heroContent.titleLines.map((line, index) => (
                    <span key={line} className="block overflow-hidden">
                      <span
                        className="hero-line block"
                        style={{ "--hero-step": index + 1 } as React.CSSProperties}
                      >
                        {line}
                      </span>
                    </span>
                  ))}
                </h1>

                <div
                  className="hero-rule h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent"
                  style={{ "--hero-step": 3 } as React.CSSProperties}
                />

                <p
                  className="hero-fade max-w-measure text-lg text-white/70"
                  style={{ "--hero-step": 4 } as React.CSSProperties}
                >
                  {heroContent.subtitle}
                </p>
              </div>

              <div
                className="hero-fade flex flex-col gap-5 rounded-card bg-neutral-25 p-6 @tablet:max-w-[340px] @tablet:p-8"
                style={{ "--hero-step": 5 } as React.CSSProperties}
              >
                <p className="text-sm font-medium leading-relaxed text-ink/80">
                  {heroContent.cardText}
                </p>
                <Button
                  href={heroContent.cardCta.href}
                  variant="primary"
                  size="md"
                  icon="icon"
                  positionIcon="right"
                  className="w-full justify-center"
                >
                  {heroContent.cardCta.label}
                </Button>
              </div>
            </div>

            <p
              className="hero-fade text-right text-xs text-white/40"
              style={{ "--hero-step": 6 } as React.CSSProperties}
            >
              {siteConfig.copyright}
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}
