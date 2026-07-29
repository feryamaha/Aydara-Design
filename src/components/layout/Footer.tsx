import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { footerSolutions, legalNav, mainNav } from "@/data/nav-config";
import { siteConfig } from "@/data/site-config";
import { Icon } from "@/scripts/Icon";
import { mailtoHref, telHref } from "@/utils/format";

/** Seção 1.11 de CONTEUDO-SITE.md. Bloco escuro como fecho da página. */
export function Footer() {
  return (
    <footer className="bg-black text-neutral-100">
      <div className="container max-w-containerLarge flex flex-col gap-16 py-20 @tablet:py-24">
        <div className="flex flex-col gap-10 @tablet:flex-row @tablet:items-start @tablet:justify-between">
          <div className="flex max-w-measure flex-col gap-6 text-neutral-100">
            <a href="#topo" className="w-fit rounded-soft" aria-label="Aydara, início">
              <Logo tone="light" label="" className="h-16 @tablet:h-20" />
            </a>
            <p className="TypographyBody text-neutral-300">{siteConfig.positioning}</p>
          </div>

          <div className="grid gap-10 @mobile:grid-cols-3 @tablet:gap-16">
            <nav aria-label="Navegação do rodapé">
              <h2 className="TypographyEyebrow text-neutral-400">Navegação</h2>
              <ul className="mt-4 flex flex-col gap-2">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex min-h-11 origin-left cursor-pointer items-center text-sm text-neutral-500 transition-all duration-200 hover:scale-110 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Soluções">
              <h2 className="TypographyEyebrow text-neutral-400">Soluções</h2>
              <ul className="mt-4 flex flex-col gap-2">
                {footerSolutions.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex min-h-11 origin-left cursor-pointer items-center text-sm text-neutral-500 transition-all duration-200 hover:scale-110 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="TypographyEyebrow text-neutral-400">Contato</h2>
              <ul className="mt-4 flex flex-col gap-2 text-sm">
                <li>
                  <a
                    href={mailtoHref()}
                    className="flex min-h-11 min-w-11 origin-left cursor-pointer items-center text-neutral-400 transition-all duration-200 hover:scale-110 hover:text-white"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a
                    href={telHref()}
                    className="flex min-h-11 min-w-11 origin-left cursor-pointer items-center text-neutral-400 transition-all duration-200 hover:scale-110 hover:text-white"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="text-neutral-400">{siteConfig.city}</li>
                <li className="mt-2 flex items-center gap-4">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex min-h-11 min-w-11 cursor-pointer items-center text-neutral-400 transition-all duration-200 hover:scale-110 hover:text-white"
                  >
                    <Icon name="iconInstagram" />
                  </a>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex min-h-11 min-w-11 cursor-pointer items-center text-neutral-400 transition-all duration-200 hover:scale-110 hover:text-white"
                  >
                    <Icon name="iconLinkedin" />
                  </a>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Behance"
                    className="flex min-h-11 min-w-11 cursor-pointer items-center text-neutral-400 transition-all duration-200 hover:scale-110 hover:text-white"
                  >
                    <Icon name="iconBehance" />
                  </a>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Dribbble"
                    className="flex min-h-11 min-w-11 cursor-pointer items-center text-neutral-400 transition-all duration-200 hover:scale-110 hover:text-white"
                  >
                    <Icon name="iconDribbble" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-neutral-800 pt-8 @mobile:flex-row @mobile:items-center @mobile:justify-between">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 origin-left cursor-pointer items-center text-sm text-neutral-500 transition-all duration-200 hover:scale-110 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="TypographyMono text-neutral-500">{siteConfig.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
