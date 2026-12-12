import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Hex değerler app/globals.css :root ile aynı tutulmalı. var(--x)
      // kullanılmıyor: Tailwind, var() renklerinde /70 gibi opaklık
      // eklerini uygulayamıyor.
      colors: {
        navy: "#14351F",
        "navy-deep": "#0B2013",
        charcoal: "#1F2A22",
        paper: "#FFFFFF",
        mist: "#F5F4F0",
        line: "#E3E0D6",
        slate: "#5F6660",
        amber: "#A9803F",
        gold: { DEFAULT: "#C9A15A", light: "#DCBF8A" },
        urgent: "#B3412A",
        "urgent-dark": "#96351F",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "6px",
      },
      maxWidth: {
        prose: "68ch",
      },
      keyframes: {
        pulse: {
          "0%": { transform: "scale(1)", opacity: "0.9" },
          "70%": { transform: "scale(2.6)", opacity: "0" },
          "100%": { transform: "scale(2.6)", opacity: "0" },
        },
      },
      animation: {
        "ping-slow": "pulse 2.4s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
