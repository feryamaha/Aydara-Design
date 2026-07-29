import Link from "next/link";
import { Nav } from "@/components/layout/Nav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { headerCta } from "@/data/nav-config";

export function Header() {
  return (
    <header id="topo" className="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
      <div className="container max-w-containerLarge flex items-center justify-between gap-6 py-4">
        <Link href="/" className="rounded-soft" aria-label="Aydara, início">
          <Logo tone="dark" priority label="" className="h-12 @tablet:h-14" />
        </Link>

        <nav aria-label="Navegação principal" className="hidden @tablet:block">
          <Nav />
        </nav>

        <div className="hidden @tablet:block">
          <Button href={headerCta.href} variant="primary" size="sm">
            {headerCta.label}
          </Button>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
