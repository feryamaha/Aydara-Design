"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import MaskedHeading from "@/components/reactbits/MaskedHeading";
import { RevealGroup, RevealItem } from "@/components/shared/Reveal";
import { Icon } from "@/scripts/Icon";
import { useDeferredMedia } from "@/hooks/shared/useDeferredMedia.hook";
import { useMagnetic } from "@/hooks/shared/useMagnetic.hook";
import { useParallax } from "@/hooks/shared/useParallax.hook";
import { heroContent } from "@/data";

export function Hero() {
  const magnetic = useMagnetic<HTMLButtonElement>();

  const parallax = useParallax<HTMLDivElement>(70);

  const mostrarVideo = useDeferredMedia();

  return (
    <section className="bg-base p-0 @tablet:p-2 @tablet:pb-0 mt-8">
      <div
        ref={parallax.ref}
        className="relative flex min-h-hero w-full flex-col justify-between gap-14 overflow-hidden rounded-none bg-black pb-10 pt-12 @tablet:rounded-card"
      >
        <div aria-hidden="true" className="absolute inset-0 bg-black" />

        {mostrarVideo ? (
          <motion.video
            style={{ y: parallax.y }}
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

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/15"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-hero-weave opacity-15" />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
        />

        <Container className="relative">
          <RevealGroup className="flex flex-col justify-between gap-14">
            <RevealItem>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary-200">
                {heroContent.eyebrow}
              </p>
            </RevealItem>

            <div className="flex flex-col gap-10 @tablet:flex-row @tablet:items-end @tablet:justify-between">
              <div className="flex max-w-[760px] flex-col gap-7">
                <RevealItem>
                  <MaskedHeading
                    text={heroContent.titleLines.join(" ")}
                    tag="h1"
                    mediaType="video"
                    src="/assets/movie/movie-1.mp4"
                    align="left"
                    weight={700}
                    tracking={-0.05}
                    lineHeight={1.02}
                    textScale={0.105}
                    reveal="rise"
                    duration={1.1}
                    stagger={0.08}
                    trigger="load"
                    brightness={1.55}
                    saturation={1.2}
                    parallax={18}
                    drift={12}
                  />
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
        </Container>
      </div>
    </section>
  );
}
