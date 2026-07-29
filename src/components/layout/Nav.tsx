"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/data/nav-config";
import { cn } from "@/lib/utils";

interface NavProps {
  className?: string;
  onNavigate?: () => void;
  orientation?: "horizontal" | "vertical";
}

export function Nav({ className, onNavigate, orientation = "horizontal" }: NavProps) {
  const pathname = usePathname();

  return (
    <ul
      className={cn(
        "flex",
        orientation === "horizontal"
          ? "items-center gap-1"
          : "flex-col items-start gap-2",
        className
      )}
    >
      {mainNav.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center rounded-pill px-3 transition-colors duration-200",
                orientation === "horizontal"
                  ? "text-sm font-medium"
                  : "TypographyH4 px-0 py-1",
                // sem hover nos itens do header, como no espelho visual
                active ? "text-ink" : "text-ink2"
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
