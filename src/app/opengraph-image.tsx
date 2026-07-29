import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const alt = `${siteConfig.brand}, ${siteConfig.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#FAF8F5",
        padding: "72px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <svg width="64" height="64" viewBox="0 0 48 48" fill="none">
          <title>Aydara</title>
          <path
            d="M24 4 A20 20 0 1 1 4 24 A16 16 0 1 1 36 24 A12 12 0 1 1 12 24 A8 8 0 1 1 28 24 A4 4 0 1 1 20 24"
            stroke="#1A1815"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 40, fontWeight: 600, color: "#1A1815" }}>
            {siteConfig.brand}
          </span>
          <span style={{ fontSize: 20, color: "#5F5850" }}>{siteConfig.descriptor}</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 62,
          fontWeight: 600,
          lineHeight: 1.05,
          letterSpacing: "-0.04em",
          color: "#1A1815",
          maxWidth: "980px",
        }}
      >
        {siteConfig.positioning}
      </div>

      <div style={{ display: "flex", fontSize: 24, color: "#5F5850" }}>
        {siteConfig.domain}
      </div>
    </div>,
    size
  );
}
