import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep-space palette
        void: "#03040c",
        nebula: "#0a0e27",
        cosmos: "#131a3a",
        aurora: "#4cc9f0",
        plasma: "#7b2ff7",
        stardust: "#f72585",
        solar: "#ffb703",
        ice: "#caf0f8",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      animation: {
        "spin-slow": "spin 40s linear infinite",
        "spin-slower": "spin 90s linear infinite",
        float: "float 6s ease-in-out infinite",
        twinkle: "twinkle 4s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "1" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6", filter: "brightness(1)" },
          "50%": { opacity: "1", filter: "brightness(1.4)" },
        },
      },
      backgroundImage: {
        "radial-nebula":
          "radial-gradient(ellipse at 50% 0%, rgba(123,47,247,0.18), transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(76,201,240,0.12), transparent 50%)",
      },
    },
  },
  plugins: [],
};

export default config;
