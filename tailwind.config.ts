import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#6366F1",
          soft: "#EEF2FF",
          dark: "#4338CA"
        },
        surface: {
          DEFAULT: "#0F172A",
          light: "#1E293B",
          muted: "#334155"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 10px 40px rgba(15, 23, 42, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
