import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#0B0B0C",
          50: "#1A1A1C",
          100: "#141416",
          200: "#101012",
          300: "#0B0B0C",
          400: "#080809",
        },
        gold: {
          DEFAULT: "var(--gold)",
          soft: "var(--gold-soft)",
          muted: "var(--gold-muted)",
          dim: "rgba(212, 175, 55, 0.15)",
        },
        surface: {
          DEFAULT: "var(--bg)",
          elevated: "var(--bg-elevated)",
          hover: "var(--bg-hover)",
        },
        fg: {
          DEFAULT: "var(--text)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
          soft: "var(--text-soft)",
        },
        theme: {
          border: "var(--border)",
          nav: "var(--nav-scrolled)",
          cursor: "var(--cursor-bg)",
        },
      },
      borderColor: {
        theme: "var(--border)",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-poppins)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(212, 175, 55, 0.18), transparent), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(212, 175, 55, 0.08), transparent), radial-gradient(ellipse 50% 30% at 20% 70%, rgba(212, 175, 55, 0.06), transparent)",
        grain:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        gold: "0 0 40px rgba(212, 175, 55, 0.15)",
        "gold-sm": "0 0 20px rgba(212, 175, 55, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
