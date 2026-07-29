"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Nav } from "@/components/layout/Nav";
import { headerCta } from "@/data/nav-config";
import { uiStrings } from "@/data/ui-strings";
import { Icon } from "@/scripts/Icon";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  return (
    <div className="@tablet:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? uiStrings.closeMenu : uiStrings.openMenu}
        onClick={() => setOpen((value) => !value)}
        className="flex h-11 w-11 items-center justify-center rounded-pill border border-line text-ink transition-colors hover:border-ink"
      >
        <Icon name={open ? "iconClose" : "iconMenu"} />
      </button>

      {open ? (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={menuRef}
            id="menu-mobile"
            className="fixed right-0 top-0 z-50 flex h-screen w-[80vw] flex-col gap-10 overflow-y-auto bg-base px-6 pb-12 pt-6"
          >
            <div className="flex items-center justify-between">
              <span className="TypographyEyebrow text-ink/60">Menu</span>
              <button
                type="button"
                aria-label={uiStrings.closeMenu}
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-pill border border-line text-ink transition-colors hover:border-ink"
              >
                <Icon name="iconClose" />
              </button>
            </div>
            <nav aria-label="Navegação principal" className="flex-1">
              <Nav orientation="vertical" onNavigate={() => setOpen(false)} />
            </nav>
            <Button
              href={headerCta.href}
              variant="primary"
              size="lg"
              className="w-full justify-center"
              onClick={() => setOpen(false)}
            >
              {headerCta.label}
            </Button>
          </div>
        </>
      ) : null}
    </div>
  );
}
