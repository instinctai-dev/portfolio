import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#060b10",
        panel: "#0b141b",
        line: "#13232c",
        brand: { DEFAULT: "#2ee6c8", dark: "#14b8a0" },
        muted: "#8da1ac",
      },
      fontFamily: {
        sans: ['"El Messiri"', '"Inter Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(46,230,200,.45)",
      },
    },
  },
  plugins: [],
};
export default config;
