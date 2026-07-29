import Image from "next/image";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

/**
 * Marca da Aydara.
 *
 * Os arquivos sao do Fernando, em public/assets/img/. `brand-logo-black.png`
 * para fundo claro e `brand-logo-white.png` para fundo escuro.
 *
 * O TAMANHO E CONTROLADO POR CLASSE TAILWIND no `className` de quem usa
 * (`h-12 w-auto`, `h-16 w-auto`), nunca por constante aqui dentro. O projeto e
 * Tailwind: dimensao e token de utilitario. `width` e `height` no <Image>
 * existem apenas para o Next calcular a proporcao intrinseca e evitar salto de
 * layout, nao definem o tamanho renderizado.
 */

type LogoTone = "dark" | "light";

interface LogoProps {
  /** `dark` = marca escura para fundo claro. `light` = marca clara para fundo escuro. */
  tone?: LogoTone;
  /** classes de dimensao, ex.: "h-14 w-auto" */
  className?: string;
  label?: string;
  priority?: boolean;
  sizes?: string;
}

const ARQUIVO: Record<LogoTone, string> = {
  dark: "/assets/img/brand-logo-black.png",
  light: "/assets/img/brand-logo-white.png",
};

/** proporcao intrinseca dos arquivos, so para o calculo de aspect ratio */
const RAZAO = { largura: 330, altura: 170 } as const;

export function Logo({
  tone = "dark",
  className,
  label,
  priority = false,
  sizes = "(max-width: 998px) 180px, 260px",
}: LogoProps) {
  const nomeAcessivel = label ?? `${siteConfig.brand}, ${siteConfig.descriptor}`;

  return (
    <Image
      src={ARQUIVO[tone]}
      alt={nomeAcessivel || siteConfig.brand}
      width={RAZAO.largura}
      height={RAZAO.altura}
      priority={priority}
      sizes={sizes}
      quality={100}
      className={cn("w-auto object-contain", className)}
    />
  );
}
