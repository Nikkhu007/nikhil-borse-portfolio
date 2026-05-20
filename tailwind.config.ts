import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Geist'", "'Inter'", "system-ui", "sans-serif"],
        display: ["'Geist'", "'Inter'", "sans-serif"],
        mono: ["'Geist Mono'", "'JetBrains Mono'", "monospace"],
      },
      colors: {
        bg: "#080810",
        surface: "#0e0e1a",
        panel: "#13131f",
        elevated: "#18182a",
        border: "rgba(255,255,255,0.07)",
        "border-strong": "rgba(255,255,255,0.12)",
        accent: "#7c6af7",
        "accent-light": "#a89bff",
        "accent-dim": "rgba(124,106,247,0.15)",
        teal: "#34d4be",
        "teal-dim": "rgba(52,212,190,0.12)",
        amber: "#f5a623",
        "amber-dim": "rgba(245,166,35,0.12)",
        rose: "#f06292",
        muted: "#52526b",
        subtle: "#2a2a3d",
      },
      backgroundImage: {
        "mesh-1": "radial-gradient(ellipse at 20% 20%, rgba(124,106,247,0.12) 0%, transparent 60%)",
        "mesh-2": "radial-gradient(ellipse at 80% 80%, rgba(52,212,190,0.08) 0%, transparent 60%)",
        "mesh-3": "radial-gradient(ellipse at 50% 50%, rgba(124,106,247,0.05) 0%, transparent 70%)",
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
        "border-flow": "border-flow 4s linear infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px) translateX(0px)" },
          "33%": { transform: "translateY(-12px) translateX(4px)" },
          "66%": { transform: "translateY(6px) translateX(-4px)" },
        },
        "pulse-glow": {
          "0%,100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
        "border-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      boxShadow: {
        "glow-sm": "0 0 15px rgba(124,106,247,0.2)",
        "glow-md": "0 0 30px rgba(124,106,247,0.25), 0 0 60px rgba(124,106,247,0.1)",
        "glow-lg": "0 0 60px rgba(124,106,247,0.3), 0 0 120px rgba(124,106,247,0.1)",
        "glow-teal": "0 0 20px rgba(52,212,190,0.25)",
        "card": "0 1px 0 0 rgba(255,255,255,0.05), 0 20px 40px rgba(0,0,0,0.4)",
        "card-hover": "0 1px 0 0 rgba(255,255,255,0.08), 0 30px 60px rgba(0,0,0,0.5), 0 0 30px rgba(124,106,247,0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
