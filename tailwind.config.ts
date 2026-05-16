import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Instrument Serif", "serif"],
        sans: ["Barlow", "system-ui", "sans-serif"],
      },
      colors: {
        espresso: "#0b0706",
        cocoa: "#2b1d16",
        latte: "#d7c3a4",
        gold: "#d2a24c",
      },
      boxShadow: {
        glow: "0 0 40px rgba(210, 162, 76, 0.25)",
      },
      backdropBlur: {
        glass: "18px",
      },
    },
  },
  plugins: [],
};

export default config;
