import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

/**
 * Imagem de compartilhamento.
 *
 * Unico lugar do projeto com estilo em objeto, e nao por classe: `ImageResponse` do
 * `next/og` renderiza por Satori, que nao le CSS de folha nem classe do Tailwind. A
 * excecao esta declarada na SPEC_002 (R7) e nao vale para nenhum componente de pagina.
 *
 * **Rebranding de 05/08/2026:** o simbolo deixou de ser o losango com recorte circular e
 * passou a ser o "A" de traco continuo entregue em
 * `public/assets/branding-aydara/aydara-symbol-light.svg`. O `d` e o mesmo daquele
 * arquivo, com o `translate(34,-20)` do original **ja somado as coordenadas**: o Satori
 * suporta mal `transform` em `path`, e a advertencia acima continua valendo.
 *
 * As cores tambem sairam da paleta antiga em tons quentes para os tokens reais de
 * `tailwind.config.ts`, que sao azuis.
 */

export const alt = `${siteConfig.brand}, ${siteConfig.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BASE = "#F7F8FA";
const INK = "#141926";
const INK2 = "#565D6D";
const ACCENT = "#24406B";

/** traco do simbolo, com o translate do SVG de origem somado ponto a ponto */
const SYMBOL_PATH =
  "M 182 368 C 156 380, 130 366, 134 340 C 138 314, 172 308, 184 332 " +
  "L 260 190 L 290 132 L 320 190 L 374 320 C 382 340, 366 358, 346 352";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: BASE,
        padding: "72px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <svg width="72" height="72" viewBox="0 0 512 512" fill="none">
          <title>Aydara</title>
          <path
            d={SYMBOL_PATH}
            stroke={INK}
            strokeWidth="58"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 40, fontWeight: 600, color: INK }}>
            {siteConfig.brand}
          </span>
          <span style={{ fontSize: 20, color: INK2 }}>{siteConfig.descriptor}</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 62,
          fontWeight: 600,
          lineHeight: 1.05,
          letterSpacing: "-0.04em",
          color: INK,
          maxWidth: "980px",
        }}
      >
        {siteConfig.positioning}
      </div>

      <div style={{ display: "flex", fontSize: 24, color: ACCENT }}>
        {siteConfig.domain}
      </div>
    </div>,
    size
  );
}
