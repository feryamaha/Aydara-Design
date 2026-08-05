"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MobileMenu } from "./MobileMenu";
import { headerCta, mainNav, uiStrings } from "@/data";
import { useHeaderScroll } from "@/hooks/shared/useHeaderScroll.hook";
import { useMagnetic } from "@/hooks/shared/useMagnetic.hook";

/**
 * Header que respira: 84px em repouso, 64px depois de 24px de scroll, com o fundo e a
 * borda ganhando opacidade. Medidas de
 * `claude-design-nova-ui-aydara/Header.dc.html:19-37,92-94`.
 *
 * **Rebranding de 05/08/2026, ordem literal do Fernando:** o header passa a usar
 * `aydara-lockup-descriptor-light.png`, que ja traz simbolo, wordmark e o descritor
 * "DESIGN & TECNOLOGIA" na mesma arte. Por isso o simbolo solto e o texto "aydara" que
 * ficavam lado a lado sairam: mante-los duplicaria o nome na tela e no leitor de tela.
 *
 * O arquivo SVG tem viewBox 1100x640 (proporcao 1,71875) com folga transparente
 * assimetrica: a tinta ocupa cerca de 48% da altura e fica deslocada para baixo. Por isso
 * a altura renderizada e maior do que a marca visivel, e o `-translate-y` compensa a
 * folga para a marca ficar opticamente centrada no header.
 *
 * `useState` aqui e estado puramente visual de layout, o que a convencao de UI separation
 * admite em `layout/`.
 */

export function Header() {
  const scrolled = useHeaderScroll();
  const magnetic = useMagnetic<HTMLAnchorElement>();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // trava a rolagem do fundo enquanto o painel de navegacao esta aberto
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  // fechar o painel ao trocar de rota
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    setMenuOpen(false);
  }, [pathname]);

  const heightClass = scrolled ? "h-[64px]" : "h-[84px]";

  return (
    <>
      <header
        className={`sticky top-0 z-[70] backdrop-blur-[10px] transition-[background-color,border-color] duration-300 ${
          scrolled ? "bg-base/[0.92]" : "bg-base/85"
        }`}
      >
        <div
          className={`mx-auto flex max-w-containerLarge @UltraWide:max-w-containerXLarge items-center justify-between gap-6 px-[5%] transition-[height] duration-[350ms] ease-editorial ${heightClass}`}
        >
          <Link href="/" aria-label="Aydara, início" className="group flex items-center">
            {/*
              `alt` vazio de proposito: o nome ja e dito pelo `aria-label` do link, e
              repetir faria o leitor de tela anunciar a marca duas vezes.
            */}
            <Image
              src="/assets/branding-aydara/aydara-lockup-descriptor-light.svg"
              alt=""
              width={1100}
              height={640}
              priority
              unoptimized
              className={`w-auto -translate-y-[4px] object-contain transition-[height] duration-[350ms] ease-editorial group-hover:opacity-80 ${
                scrolled ? "h-[88px]" : "h-[120px]"
              }`}
            />
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-9 @tablet:flex"
          >
            {mainNav.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-[14px] font-medium tracking-[-0.01em] no-underline transition-colors duration-200 hover:text-ink ${
                    isActive ? "text-ink" : "text-ink2"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href={headerCta.href}
              className="hidden whitespace-nowrap rounded-pill bg-ink px-[22px] py-[11px] text-[14px] font-semibold text-neutral-50 no-underline transition-colors transition-transform duration-[250ms] hover:bg-primary-500 @tablet:block"
              onMouseMove={magnetic.onMouseMove}
              onMouseLeave={magnetic.onMouseLeave}
            >
              {headerCta.label}
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? uiStrings.closeMenu : uiStrings.openMenu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-11 w-11 items-center justify-center rounded-soft border border-line bg-transparent @tablet:hidden"
            >
              <span
                aria-hidden="true"
                className={
                  menuOpen
                    ? "relative block h-0.5 w-5 bg-ink shadow-[0_0_0_#1A1815,0_0_0_#1A1815]"
                    : "relative block h-0.5 w-5 bg-ink shadow-[0_-7px_0_#1A1815,0_7px_0_#1A1815]"
                }
              />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <MobileMenu
          items={mainNav}
          cta={headerCta}
          activeHref={pathname}
          onNavigate={() => setMenuOpen(false)}
          onClose={() => setMenuOpen(false)}
        />
      ) : null}
    </>
  );
}
