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
        canvas: "var(--bg)",
        paper: "var(--bg-secondary)",
        mist: "var(--bg-alt)",
        ink: "var(--text)",
        slate: "var(--text-secondary)",
        muted: "var(--text-muted)",
        accent: {
          DEFAULT: "var(--accent)",
          bg: "var(--accent-bg)",
        },
        line: "var(--border)",
        "on-accent": "var(--on-accent)",
        danger: "var(--danger)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        nav: "var(--shadow-nav)",
        card: "var(--shadow-card)",
        lift: "var(--shadow-hover)",
        portrait: "var(--shadow-portrait)",
        current: "var(--shadow-current)",
      },
      transitionDuration: {
        320: "320ms",
      },
    },
  },
  plugins: [],
};

export default config;
