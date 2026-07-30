import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";
import plugin from "tailwindcss/plugin";

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/scripts/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /**
         * Acento primario: azul profundo, proximo do preto.
         * Ordem literal do Fernando em 30/07/2026: "paleta de cores azul mais escuro
         * bem proximo de preto no site inteiro". Substitui o cobalto claro anterior.
         *
         * Uso por fundo: em fundo claro o acento e `primary-600`/`700`; em fundo escuro
         * um azul quase preto desaparece, entao la se usa `primary-300`/`400`.
         */
        primary: {
          25: "#F3F5F9",
          50: "#E6EAF2",
          100: "#C7D0E2",
          200: "#9EACC9",
          300: "#7086AE",
          400: "#46608E",
          500: "#24406B",
          600: "#1A3054",
          700: "#12233E",
          800: "#0C182C",
          900: "#070F1C",
          950: "#04080F",
        },
        // neutros: claros frios no topo, azul quase preto na base
        neutral: {
          0: "#FFFFFF",
          25: "#FCFDFE",
          50: "#F7F8FA",
          100: "#ECEEF3",
          200: "#DADEE7",
          300: "#BCC2D0",
          400: "#8F97A8",
          500: "#6F7788",
          600: "#565D6D",
          700: "#414755",
          800: "#252B38",
          900: "#141926",
          950: "#0B0F19",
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
        base: "#F7F8FA",
        surface: "#ECEEF3",
        line: "#DADEE7",
        ink: "#141926",
        ink2: "#565D6D",
        /**
         * `paper` e o mesmo valor de `base`, e existe por seguranca de nome:
         * `base` tambem e chave de `fontSize`, entao `text-base` resolve como tamanho de
         * fonte, nunca como cor. Para texto claro sobre escuro, usar `text-paper`.
         * Foi exatamente essa colisao que deixou o CTA do hero com texto preto em fundo
         * preto.
         */
        paper: "#F7F8FA",
        // fundo escuro do site: azul quase preto
        black: "#080B14",
        accent: {
          DEFAULT: "#24406B",
          default: "#24406B",
          light: "#E6EAF2",
        },

        /**
         * Camada de compatibilidade dos componentes copiados do Dashboard DentalUNI.
         *
         * Os arquivos de `src/components/ui/` vieram por copia literal e nao podem ser
         * reescritos (AGENTS.md secao 10). Eles referenciam 25 tokens distintos que nao
         * existiam neste config, em 58 ocorrencias, e o Tailwind nao acusa classe
         * desconhecida: ela apenas nao gera CSS, e o componente renderiza sem cor.
         * Estes escopos mapeiam aqueles nomes sobre a paleta Aydara, que e o caminho que
         * a regra 1 do pedido determina: estender o config quando faltar um token.
         */
        secondary: {
          0: "#FFFFFF",
          25: "#FCFDFE",
          50: "#F7F8FA",
          100: "#ECEEF3",
          200: "#DADEE7",
          300: "#BCC2D0",
          400: "#8F97A8",
          500: "#6F7788",
          600: "#565D6D",
          700: "#414755",
          800: "#252B38",
          900: "#141926",
          950: "#0B0F19",
        },
        stroke: {
          100: "#DADEE7",
          200: "#BCC2D0",
        },
        redSTD: "#A32B22",
        danger: {
          secondary: {
            bg: "#FDF4F3",
            "hover-bg": "#F8E4E2",
            border: "#EDBAB5",
            "hover-border": "#DE9A93",
            text: "#A32B22",
            "hover-text": "#6B1B15",
          },
          tertiary: {
            text: "#A32B22",
            "hover-text": "#6B1B15",
          },
        },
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
        containerLarge: "1440px",
        containerXLarge: "1760px",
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
        "10": "0 1px 4px 0 rgba(11,15,25,0.07), 0 1px 2px 0 rgba(11,15,25,0.07)",
        "60": "0 4px 12px 0 rgba(11,15,25,0.14)",
        "69": "0 4px 16px 0 rgba(11,15,25,0.07), 0 2px 6px 0 rgba(11,15,25,0.09)",
        focus: "0 0 0 3px rgba(36,64,107,0.35)",
        // elevacao de 6px dos cartoes de WhyAydara
        lift: "0 12px 28px -12px rgba(11,15,25,0.22)",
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

      minHeight: {
        hero: "640px",
      },

      /**
       * Camadas de fundo medidas no prototipo (`claude-design-nova-ui-aydara/`).
       * Vivem no config porque `repeating-linear-gradient` com virgula nao cabe em
       * valor arbitrario de classe sem virar ilegivel.
       */
      backgroundImage: {
        "hero-weave":
          "repeating-linear-gradient(115deg,#101524 0px,#101524 2px,#080B14 2px,#080B14 34px)",
        "hero-veil":
          "linear-gradient(100deg,rgba(8,11,20,0.58) 10%,rgba(8,11,20,0.78) 55%,rgba(8,11,20,0.94) 100%)",
        "hero-rule":
          "linear-gradient(to right,rgba(255,255,255,0.5),rgba(255,255,255,0.1),transparent)",
      },
    },

    container: {
      center: true,
      padding: "5%",
      screens: {
        containerFull: "100%",
        containerLarge: "1440px",
        containerXLarge: "1760px",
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

      /**
       * Escala fluida copiada dos `clamp()` do prototipo, valor por valor.
       * Existe como token para que nenhuma pagina precise de `style` inline
       * (regra 1 do pedido, R7 da SPEC_002).
       */
      /**
       * Titulo display gigante, o gesto tipografico medido em `insany.com.br` em
       * 30/07/2026: 144px a 161px num viewport de 1440, peso 600 e tracking -0.06em,
       * ou seja cerca de 10vw. Usado em FAQ, no wordmark do rodape e nas aberturas.
       */
      "fluid-display": [
        "clamp(3rem,10vw,11rem)",
        { lineHeight: "0.92", letterSpacing: "-0.06em" },
      ],
      "fluid-hero": [
        "clamp(2.25rem,5.4vw,5.6rem)",
        { lineHeight: "0.98", letterSpacing: "-0.04em" },
      ],
      "fluid-page": [
        "clamp(2.4rem,5.6vw,5.2rem)",
        { lineHeight: "1.03", letterSpacing: "-0.03em" },
      ],
      "fluid-brand": [
        "clamp(2.6rem,6vw,5.6rem)",
        { lineHeight: "1", letterSpacing: "-0.04em" },
      ],
      "fluid-section": [
        "clamp(2rem,4.2vw,3.8rem)",
        { lineHeight: "1.05", letterSpacing: "-0.03em" },
      ],
      "fluid-section-sm": [
        "clamp(2rem,4vw,2.8rem)",
        { lineHeight: "1.1", letterSpacing: "-0.03em" },
      ],
      "fluid-cta": [
        "clamp(2rem,4.6vw,4rem)",
        { lineHeight: "1.05", letterSpacing: "-0.03em" },
      ],
      "fluid-cta-sm": [
        "clamp(1.8rem,4vw,2.6rem)",
        { lineHeight: "1.08", letterSpacing: "-0.03em" },
      ],
      "fluid-detail": [
        "clamp(2rem,4.4vw,3.2rem)",
        { lineHeight: "1.06", letterSpacing: "-0.03em" },
      ],
      "fluid-detail-sm": [
        "clamp(2rem,4.4vw,3rem)",
        { lineHeight: "1.08", letterSpacing: "-0.03em" },
      ],
      "fluid-contact": [
        "clamp(2.2rem,5vw,3.6rem)",
        { lineHeight: "1.05", letterSpacing: "-0.03em" },
      ],
      "fluid-legal": [
        "clamp(2rem,4.4vw,2.8rem)",
        { lineHeight: "1.1", letterSpacing: "-0.03em" },
      ],
      "fluid-row": [
        "clamp(1.4rem,2.4vw,2rem)",
        { lineHeight: "1.2", letterSpacing: "-0.02em" },
      ],
      "fluid-row-lg": [
        "clamp(1.4rem,2.6vw,2.1rem)",
        { lineHeight: "1.2", letterSpacing: "-0.02em" },
      ],
      "fluid-block": [
        "clamp(1.5rem,3vw,2.1rem)",
        { lineHeight: "1.15", letterSpacing: "-0.02em" },
      ],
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
