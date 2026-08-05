"use client";

import Image from "next/image";
import Link from "next/link";
import type { CtaLink, NavItem } from "@/types";

/**
 * Painel de navegacao em tela cheia, abaixo de 999px.
 * Medidas de `claude-design-nova-ui-aydara/Header.dc.html:40-45`.
 * Cobertura total (top-0 bottom-0) com bg-white solido e barra superior
 * com logo e botao de fechar, para nao depender do header transparente.
 */

interface MobileMenuProps {
  items: readonly NavItem[];
  cta: CtaLink;
  activeHref: string;
  onNavigate: () => void;
  onClose: () => void;
}

export function MobileMenu({
  items,
  cta,
  activeHref,
  onNavigate,
  onClose,
}: MobileMenuProps) {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col justify-between bg-white px-[5%] py-4 @tablet:hidden">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="Aydara, início"
            className="flex items-center"
            onClick={onNavigate}
          >
            {/*
              Painel de fundo branco, entao a variante de tinta escura, a mesma do header.
              Rebranding de 05/08/2026.
            */}
            <Image
              src="/assets/branding-aydara/aydara-lockup-descriptor-light.png"
              alt=""
              width={220}
              height={128}
              priority
              className="h-[64px] w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-soft border border-line bg-transparent"
          >
            <span
              aria-hidden="true"
              className="relative block h-0.5 w-5 bg-ink shadow-[0_0_0_#1A1815,0_0_0_#1A1815]"
            />
          </button>
        </div>

        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={item.href === activeHref ? "page" : undefined}
            className="border-b border-line py-4 text-[28px] font-semibold tracking-[-0.03em] text-ink no-underline"
          >
            {item.label}
          </Link>
        ))}
      </div>
      <Link
        href={cta.href}
        onClick={onNavigate}
        className="rounded-pill bg-ink px-[22px] py-4 text-center text-[16px] font-semibold text-neutral-50 no-underline"
      >
        {cta.label}
      </Link>
    </div>
  );
}
