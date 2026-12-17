import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0a0b0e", 900: "#07080a", 800: "#0d0e12", 700: "#131419", 600: "#1a1b22", 500: "#24252e" },
        line: "#23242b",
        muted: "#a3a3a3",
        brand: { DEFAULT: "#06b6d4", 400: "#22d3ee", 500: "#06b6d4", 600: "#0891b2" },
      },
      fontFamily: {
        sans: ["Inter Variable", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        fadeUp: { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
        dash: { to: { strokeDashoffset: "-24" } },
      },
      animation: { marquee: "marquee 40s linear infinite", fadeUp: "fadeUp .6s ease both", dash: "dash 1.2s linear infinite" },
    },
  },
  plugins: [],
} satisfies Config;
