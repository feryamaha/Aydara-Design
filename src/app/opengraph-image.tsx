import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const alt = `${siteConfig.brand}, ${siteConfig.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BASE = "#F7F8FA";
const INK = "#141926";
const INK2 = "#565D6D";
const ACCENT = "#24406B";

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
