import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 8px 24px rgba(0,0,0,.25)",
        inner: "inset 0 0 0 1px rgba(255,255,255,.06)"
      },
      borderRadius: {
        xl2: "1rem",
        xl3: "1.25rem"
      }
    },
  },
  plugins: [],
};
export default config;
