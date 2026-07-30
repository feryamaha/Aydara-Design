import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

/**
 * Imagem de compartilhamento.
 *
 * Unico lugar do projeto com estilo em objeto, e nao por classe: `ImageResponse` do
 * `next/og` renderiza por Satori, que nao le CSS de folha nem classe do Tailwind. A
 * excecao esta declarada na SPEC_002 (R7) e nao vale para nenhum componente de pagina.
 *
 * O simbolo e o losango da marca nova, com o recorte circular no topo, desenhado como
 * poligono e circulo, sem `transform`, que o Satori suporta mal. Geometria conferida
 * contra o thumbnail do prototipo
 * (`claude-design-nova-ui-aydara/Home-standalone-src.dc.html:11-14`).
 */

export const alt = `${siteConfig.brand}, ${siteConfig.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BASE = "#FAF8F5";
const INK = "#1A1815";
const INK2 = "#5F5850";
const ACCENT = "#2547E0";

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
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <title>Aydara</title>
          <polygon points="32,8 56,32 32,56 8,32" fill={INK} />
          <circle cx="32" cy="8" r="9.5" fill={BASE} />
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
