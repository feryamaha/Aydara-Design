"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MobileMenu } from "./MobileMenu";
import { headerCta, mainNav, uiStrings } from "@/data";
import { useHeaderScroll } from "@/hooks/shared/useHeaderScroll.hook";

/**
 * Header que respira: 84px em repouso, 64px depois de 24px de scroll, com o fundo e a
 * borda ganhando opacidade. Medidas de
 * `claude-design-nova-ui-aydara/Header.dc.html:19-37,92-94`.
 *
 * A logo nova ja traz o wordmark "Design & Tecnologia" embutido na imagem, por isso o
 * texto que existia ao lado dela foi removido (SPEC_002 R10). O arquivo e 2400x600, e
 * `Image` recebe a proporcao real para nao causar deslocamento de layout.
 *
 * `useState` aqui e estado puramente visual de layout, o que a convencao de UI separation
 * admite em `layout/`.
 */

export function Header() {
  const scrolled = useHeaderScroll();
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
          <Link
            href="/"
            aria-label="Aydara, início"
            className="group flex items-center gap-2.5"
          >
            {/*
              O simbolo e quadrado (256x256), por isso `width` e `height` iguais: passar
              194x64 aqui declarava uma proporcao que o arquivo nao tem.
              `alt` vazio de proposito: o nome ja e dito pelo wordmark ao lado e pelo
              `aria-label` do link, e repetir faria o leitor de tela anunciar duas vezes.
            */}
            <Image
              src="/assets/img/aydara-favicon-black.png"
              alt=""
              width={64}
              height={64}
              priority
              className="h-8 w-8 object-contain"
            />
            {/*
              Tamanho fixo de 26px. Antes havia `text-fluid-display` junto de `text-2xl`
              no mesmo elemento: sao duas classes da mesma propriedade, a display de ate
              9rem vencia, e o wordmark saia com quase 100px de altura dentro de um header
              de 84px.
            */}
            <span className="block select-none text-[26px] font-semibold leading-none tracking-[-0.05em] text-ink transition-colors duration-300 group-hover:text-primary-700">
              aydara
            </span>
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
              className="hidden whitespace-nowrap rounded-pill bg-ink px-[22px] py-[11px] text-[14px] font-semibold text-neutral-50 no-underline transition-colors duration-[250ms] hover:bg-primary-500 @tablet:block"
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
