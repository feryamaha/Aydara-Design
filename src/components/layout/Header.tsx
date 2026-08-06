"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MobileMenu } from "./MobileMenu";
import { Container } from "@/components/ui/Container";
import { headerCta, mainNav, uiStrings } from "@/data";
import { useHeaderScroll } from "@/hooks/shared/useHeaderScroll.hook";
import { useMagnetic } from "@/hooks/shared/useMagnetic.hook";

export function Header() {
  const scrolled = useHeaderScroll();
  const magnetic = useMagnetic<HTMLAnchorElement>();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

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
        <Container
          className={`flex items-center justify-between gap-6 transition-[height] duration-[350ms] ease-editorial ${heightClass}`}
        >
          <Link href="/" aria-label="Aydara, início" className="group flex items-center">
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
                  className={`text-[14px] font-medium tracking-[-0.01em] no-underline transition-colors duration-200 hover:text-primary-500 ${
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
        </Container>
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
