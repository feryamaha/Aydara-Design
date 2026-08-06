"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { SplashOnHover } from "@/components/shared/SplashOnHover";

const GridDistortion = dynamic(() => import("@/components/reactbits/GridDistortion"), {
  ssr: false,
});
import { Container } from "@/components/ui/Container";
import { Icon } from "@/scripts/Icon";
import { RevealGroup, RevealItem } from "@/components/shared/Reveal";
import {
  footerContactHeading,
  footerNavHeading,
  footerSolutions,
  footerSolutionsHeading,
  legalNav,
  mainNav,
  siteConfig,
} from "@/data";

const socialLinks = [
  { href: siteConfig.linkedin, label: "LinkedIn", icon: "iconLinkedin" },
  { href: siteConfig.github, label: "GitHub", icon: "iconGithub" },
] as const;

const columnHeadingClass =
  "mb-5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink2";

const columnLinkClass =
  "relative inline-block w-fit text-[15px] text-ink2 no-underline transition-colors duration-300 hover:text-primary-500 " +
  "after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 " +
  "after:bg-primary-500 after:transition-transform after:duration-300 after:ease-editorial hover:after:scale-x-100 " +
  "focus-visible:after:scale-x-100";

export function Footer() {
  return (
    <footer className="bg-surface text-ink">
      <Container className="pb-10 pt-24">
        <RevealGroup className="flex flex-col gap-16">
          <RevealItem>
            <div className="flex flex-col gap-3">
              <a
                href={`tel:+${siteConfig.whatsapp}`}
                className="group w-fit text-[clamp(1.5rem,3.4vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink no-underline transition-[color,transform] duration-300 ease-editorial hover:translate-x-1 hover:text-primary-500"
              >
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group w-fit text-[clamp(1.5rem,3.4vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink no-underline transition-[color,transform] duration-300 ease-editorial hover:translate-x-1 hover:text-primary-500"
              >
                {siteConfig.email}
              </a>
            </div>
          </RevealItem>

          <RevealItem>
            <div className="grid grid-cols-2 gap-10 border-t border-line pt-12 @mobile:grid-cols-4">
              <nav aria-label="Navegação do rodapé">
                <h2 className={columnHeadingClass}>{footerNavHeading}</h2>
                <ul className="flex list-none flex-col gap-3 p-0">
                  {mainNav.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={columnLinkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label={footerSolutionsHeading}>
                <h2 className={columnHeadingClass}>{footerSolutionsHeading}</h2>
                <ul className="flex list-none flex-col gap-3 p-0">
                  {footerSolutions.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={columnLinkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <h2 className={columnHeadingClass}>{footerContactHeading}</h2>
                <ul className="flex list-none flex-col gap-3 p-0">
                  <li className="text-[15px] text-ink2">{siteConfig.city}</li>
                  <li>
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp}`}
                      target="_blank"
                      rel="noopener"
                      className={`${columnLinkClass} inline-flex items-center gap-1.5`}
                    >
                      WhatsApp
                      <Icon name="iconArrowUpRight" size={13} aria-hidden="true" />
                    </a>
                  </li>
                  {legalNav.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={columnLinkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className={columnHeadingClass}>Social</h2>
                <ul className="flex list-none flex-col gap-3 p-0">
                  {socialLinks.map((social) => (
                    <li key={social.href}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener"
                        className={`${columnLinkClass} inline-flex items-center gap-1.5`}
                      >
                        {social.label}
                        <Icon name="iconArrowUpRight" size={13} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </Container>

      <SplashOnHover className="relative bg-black">
        <Container className="relative flex flex-col gap-8 py-10">
          <Link
            href="/"
            aria-label="Aydara, voltar ao início"
            className="block w-fit self-center no-underline transition-opacity duration-300 hover:opacity-80 @mobile:self-end"
          >
            <span
              aria-label="Aydara, Design e Tecnologia"
              className="block h-[220px] w-[378px] @mobile:h-[340px] @mobile:w-[584px]"
            >
              <GridDistortion
                imageSrc="/assets/branding-aydara/aydara-lockup-descriptor-dark.png"
                grid={12}
                mouse={0.08}
                strength={0.09}
                relaxation={0.94}
                className="h-full w-full"
              />
            </span>
          </Link>

          <div className="flex flex-col gap-2 border-t border-neutral-800 pt-6 @mobile:flex-row @mobile:items-center @mobile:justify-between">
            <p className="font-mono text-[12px] text-neutral-400">
              {siteConfig.copyright}
            </p>
            <p className="font-mono text-[12px] text-neutral-500">
              {siteConfig.positioning}
            </p>
          </div>
        </Container>
      </SplashOnHover>
    </footer>
  );
}
