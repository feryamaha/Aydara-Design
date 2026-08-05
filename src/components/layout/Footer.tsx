import Link from "next/link";
import Image from "next/image";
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

/**
 * Rodape no gesto lido em `insany.com.br` em 30/07/2026:
 *   1. faixa clara com contato em corpo grande, depois as colunas de navegacao;
 *   2. bloco escuro de fecho, com a marca e o copyright.
 *
 * **Rebranding de 05/08/2026, ordem literal do Fernando:** o fecho deixou de ser o
 * wordmark em texto `fluid-display` e passou a ser a arte entregue,
 * `aydara-lockup-descriptor-dark.png`, que ja traz simbolo, nome e descritor. O bloco 2
 * e o 3 da estrutura anterior viraram um so, porque a arte de tinta clara exige fundo
 * escuro para existir.
 *
 * Sem o simbolo `®` ao lado do nome: a Insany usa porque tem registro. Afirmar registro
 * de marca que nao existe e declaracao falsa.
 */

const socialLinks = [
  { href: siteConfig.linkedin, label: "LinkedIn", icon: "iconLinkedin" },
  { href: siteConfig.github, label: "GitHub", icon: "iconGithub" },
] as const;

const columnHeadingClass =
  "mb-5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink2";

/**
 * Hover dos links do rodape: um filete cresce da esquerda para a direita e o texto
 * escurece. O filete e um pseudo-elemento com `scale-x`, e nao `text-decoration`, porque
 * assim ele anima e fica na linha de base certa, sem encostar nas descidas das letras.
 */
const columnLinkClass =
  "relative inline-block w-fit text-[15px] text-ink2 no-underline transition-colors duration-300 hover:text-ink " +
  "after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 " +
  "after:bg-ink after:transition-transform after:duration-300 after:ease-editorial hover:after:scale-x-100 " +
  "focus-visible:after:scale-x-100";

export function Footer() {
  return (
    <footer className="bg-surface text-ink">
      <div className="mx-auto max-w-containerLarge @UltraWide:max-w-containerXLarge px-[5%] pb-10 pt-24">
        <RevealGroup className="flex flex-col gap-16">
          {/* contato em corpo grande, o primeiro gesto do rodape da referencia */}
          <RevealItem>
            <div className="flex flex-col gap-3">
              <a
                href={`tel:+${siteConfig.whatsapp}`}
                className="group w-fit text-[clamp(1.5rem,3.4vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink no-underline transition-[color,transform] duration-300 ease-editorial hover:translate-x-1 hover:text-primary-600"
              >
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group w-fit text-[clamp(1.5rem,3.4vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink no-underline transition-[color,transform] duration-300 ease-editorial hover:translate-x-1 hover:text-primary-600"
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
      </div>

      {/*
        Fecho escuro do rodape. A marca entrou aqui em 05/08/2026, por ordem literal do
        Fernando de usar `aydara-lockup-descriptor-dark.png` no rodape: aquela arte e a
        variante de tinta clara, feita para fundo escuro. Sobre a faixa `bg-surface` do
        bloco de cima ela ficaria invisivel, entao o fecho da marca desceu para a barra
        escura que ja existia, em vez de se criar um bloco escuro novo.
      */}
      <div className="bg-black">
        <div className="mx-auto flex max-w-containerLarge @UltraWide:max-w-containerXLarge flex-col gap-8 px-[5%] py-10">
          <Link
            href="/"
            aria-label="Aydara, voltar ao início"
            className="block w-fit self-center no-underline transition-opacity duration-300 hover:opacity-80 @mobile:self-end"
          >
            <Image
              src="/assets/branding-aydara/aydara-lockup-descriptor-dark.svg"
              alt=""
              width={1100}
              height={640}
              unoptimized
              className="h-[220px] w-auto object-contain @mobile:h-[340px]"
            />
          </Link>

          <div className="flex flex-col gap-2 border-t border-neutral-800 pt-6 @mobile:flex-row @mobile:items-center @mobile:justify-between">
            <p className="font-mono text-[12px] text-neutral-400">
              {siteConfig.copyright}
            </p>
            <p className="font-mono text-[12px] text-neutral-500">
              {siteConfig.positioning}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
