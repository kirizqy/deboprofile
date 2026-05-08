import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#fff9e6",
          100: "#fff0bd",
          200: "#ffe381",
          300: "#ffd34a",
          400: "#f5bd18",
          500: "#d99f0b",
          600: "#a87406",
          700: "#7a5108"
        },
        carbon: {
          950: "#050505",
          900: "#0b0b0d",
          850: "#111114",
          800: "#171719"
        }
      },
      boxShadow: {
        gold: "0 24px 80px rgba(217, 159, 11, 0.16)",
        soft: "0 18px 50px rgba(0, 0, 0, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
