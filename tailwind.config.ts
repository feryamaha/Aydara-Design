import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";
import plugin from "tailwindcss/plugin";

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/scripts/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // acento ruivo da marca
        primary: {
          25: "#FDF7F4",
          50: "#FAEDE6",
          100: "#F3D6C6",
          200: "#E9B79E",
          300: "#DD9573",
          400: "#D07750",
          500: "#C25A2C",
          600: "#A54A24",
          700: "#863A1B",
          800: "#672C14",
          900: "#491E0E",
          950: "#2A1108",
        },
        // base clara ate a tinta
        neutral: {
          0: "#FFFFFF",
          25: "#FDFCFA",
          50: "#FAF8F5",
          100: "#F0EBE4",
          200: "#E0D9CF",
          300: "#C9BFB2",
          400: "#ABA093",
          500: "#8B8073",
          600: "#6E6459",
          700: "#5F5850",
          800: "#3C3830",
          900: "#292520",
          950: "#1A1815",
        },
        // acento secundario verde-azulado
        accent2: {
          25: "#F2F8F7",
          50: "#E2F0EF",
          100: "#C2DFDC",
          200: "#97C6C2",
          300: "#6AACA7",
          400: "#40908B",
          500: "#1F5F5B",
          600: "#1A514E",
          700: "#154240",
          800: "#103331",
          900: "#0B2423",
          950: "#061514",
        },
        // aliases semanticos
        base: "#FAF8F5",
        surface: "#F0EBE4",
        line: "#E0D9CF",
        ink: "#1A1815",
        ink2: "#5F5850",
        accent: "#C25A2C",
        auxiliary: {
          success: {
            background: "#EFF8F2",
            border: "#B9DEC8",
            default: "#1B7A4B",
            dark: "#0E4429",
          },
          danger: {
            background: "#FDF4F3",
            border: "#EDBAB5",
            default: "#A32B22",
            dark: "#6B1B15",
          },
          info: {
            background: "#F1F7F6",
            border: "#B8D6D3",
            default: "#1F5F5B",
            dark: "#123B39",
          },
          warning: {
            background: "#FDF7EC",
            border: "#EBD3A2",
            default: "#A9761A",
            dark: "#63450D",
          },
        },
      },
      maxWidth: {
        containerLarge: "1200px",
        prose: "68ch",
        measure: "58ch",
      },
      spacing: {
        section: "200px",
        "section-sm": "96px",
        gutter: "4px",
      },
      borderRadius: {
        pill: "50px",
        card: "14px",
        soft: "12px",
        chip: "11px",
      },
      fontFamily: {
        inter: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-fragmentMono)", ...defaultTheme.fontFamily.mono],
      },
      boxShadow: {
        "10": "0 1px 4px 0 rgba(26,24,21,0.06), 0 1px 2px 0 rgba(26,24,21,0.06)",
        "60": "0 4px 12px 0 rgba(26,24,21,0.12)",
        "69": "0 4px 16px 0 rgba(26,24,21,0.06), 0 2px 6px 0 rgba(26,24,21,0.08)",
        focus: "0 0 0 3px rgba(194,90,44,0.35)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marqueeLeft: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        arrowNudge: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(3px)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.4s ease-out forwards",
        riseIn: "riseIn 0.5s ease-out forwards",
        marquee: "marqueeLeft 38s linear infinite",
        "arrow-nudge": "arrowNudge 1.2s ease-in-out infinite",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },

    container: {
      center: true,
      padding: "5%",
      screens: {
        containerFull: "100%",
        containerLarge: "1200px",
      },
    },

    fontSize: {
      xs: ["0.75rem", { lineHeight: "140%", letterSpacing: "-0.01em" }],
      sm: ["0.875rem", { lineHeight: "130%", letterSpacing: "-0.02em" }],
      base: ["1rem", { lineHeight: "155%", letterSpacing: "-0.01em" }],
      md: ["1.0625rem", { lineHeight: "155%", letterSpacing: "-0.01em" }],
      lg: ["1.1875rem", { lineHeight: "145%", letterSpacing: "-0.02em" }],
      xl: ["1.375rem", { lineHeight: "130%", letterSpacing: "-0.03em" }],
      "2xl": ["1.75rem", { lineHeight: "120%", letterSpacing: "-0.04em" }],
      "3xl": ["2.25rem", { lineHeight: "115%", letterSpacing: "-0.05em" }],
      "4xl": ["2.5rem", { lineHeight: "110%", letterSpacing: "-0.06em" }],
      "5xl": ["3rem", { lineHeight: "108%", letterSpacing: "-0.06em" }],
      "6xl": ["3.75rem", { lineHeight: "110%", letterSpacing: "-0.06em" }],
      "7xl": ["5.375rem", { lineHeight: "100%", letterSpacing: "-0.05em" }],
      "8xl": ["9rem", { lineHeight: "92%", letterSpacing: "-0.06em" }],
    },

    screens: {
      ...defaultTheme.screens,
      "@mobile": { min: "639px" },
      "@tablet": { min: "999px" },
      "@laptop": { min: "1025px" },
      "@Desktop": { min: "1281px" },
      "@Desktop1440": { min: "1438px" },
      "@LargeDesktop": { min: "1537px" },
      "@UltraWide": { min: "1929px" },
    },
  },

  plugins: [
    plugin(({ addUtilities, theme }) => {
      const ink = theme("colors.ink") as string;
      const ink2 = theme("colors.ink2") as string;
      const inter = "var(--font-inter)";
      const mono = "var(--font-fragmentMono)";

      addUtilities({
        ".TypographyDisplay": {
          fontFamily: inter,
          fontSize: "clamp(3rem, 11.25vw, 9rem)",
          fontWeight: "600",
          lineHeight: "92%",
          letterSpacing: "-0.06em",
          color: ink,
        },
        ".TypographyH1": {
          fontFamily: inter,
          fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
          fontWeight: "600",
          lineHeight: "110%",
          letterSpacing: "-0.06em",
          color: ink,
        },
        ".TypographyH2": {
          fontFamily: inter,
          fontSize: "clamp(2.5rem, 6.5vw, 5.375rem)",
          fontWeight: "600",
          lineHeight: "100%",
          letterSpacing: "-0.05em",
        },
        ".TypographyH3": {
          fontFamily: inter,
          fontSize: "clamp(1.625rem, 3.2vw, 2.5rem)",
          fontWeight: "600",
          lineHeight: "110%",
          letterSpacing: "-0.06em",
          color: ink,
        },
        ".TypographyH4": {
          fontFamily: inter,
          fontSize: "clamp(1.25rem, 2vw, 1.5rem)",
          fontWeight: "600",
          lineHeight: "125%",
          letterSpacing: "-0.04em",
          color: ink,
        },
        ".TypographyLead": {
          fontFamily: inter,
          fontSize: "clamp(1.125rem, 2vw, 1.5rem)",
          fontWeight: "500",
          lineHeight: "135%",
          letterSpacing: "-0.035em",
          color: ink2,
        },
        ".TypographyBody": {
          fontFamily: inter,
          fontSize: "1rem",
          fontWeight: "500",
          lineHeight: "145%",
          letterSpacing: "-0.025em",
          color: ink2,
          "@media (min-width: 999px)": {
            fontSize: "1.0625rem",
          },
        },
        ".TypographyBodyStrong": {
          fontFamily: inter,
          fontSize: "1rem",
          fontWeight: "500",
          lineHeight: "155%",
          letterSpacing: "-0.01em",
          color: ink,
          "@media (min-width: 999px)": {
            fontSize: "1.0625rem",
          },
        },
        ".TypographySm": {
          fontFamily: inter,
          fontSize: "0.875rem",
          fontWeight: "500",
          lineHeight: "130%",
          letterSpacing: "-0.02em",
          color: ink2,
        },
        ".TypographyEyebrow": {
          fontFamily: mono,
          fontSize: "0.75rem",
          fontWeight: "400",
          lineHeight: "140%",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: ink2,
        },
        ".TypographyIndex": {
          fontFamily: mono,
          fontSize: "0.875rem",
          fontWeight: "400",
          lineHeight: "140%",
          letterSpacing: "0.02em",
          color: ink2,
        },
        ".TypographyMono": {
          fontFamily: mono,
          fontSize: "0.8125rem",
          fontWeight: "400",
          lineHeight: "150%",
          letterSpacing: "0.01em",
          color: ink2,
        },

        ".line-height": {
          "&-92": { lineHeight: "92%" },
          "&-100": { lineHeight: "100%" },
          "&-110": { lineHeight: "110%" },
          "&-120": { lineHeight: "120%" },
          "&-130": { lineHeight: "130%" },
          "&-140": { lineHeight: "140%" },
          "&-155": { lineHeight: "155%" },
        },
        ".letter-spacing": {
          "&-tight": { letterSpacing: "-0.06em" },
          "&-snug": { letterSpacing: "-0.04em" },
          "&-normal": { letterSpacing: "-0.01em" },
          "&-wide": { letterSpacing: "0.06em" },
        },
        ".scrollbar-none": {
          "scrollbar-width": "none",
          "-ms-overflow-style": "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        },
      });
    }),
  ],
} satisfies Config;
