import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        fg: token("fg"),
        muted: token("muted"),
        line: token("line"),
        accent: token("accent"),
        accent2: token("accent2"),
        live: token("live"),
        warn: token("warn"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        window:
          "0 1px 0 0 rgb(var(--highlight) / 0.06) inset, 0 30px 80px -20px rgb(0 0 0 / 0.35), 0 0 0 1px rgb(var(--line) / 0.12)",
        icon: "0 8px 24px -8px rgb(0 0 0 / 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
