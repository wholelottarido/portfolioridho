import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#f5f7fb",
        panel: "rgba(255, 255, 255, 0.72)",
        panelAlt: "rgba(248, 250, 252, 0.9)",
        line: "#d7e0ea",
        muted: "#64748b",
        accent: {
          DEFAULT: "#2563eb",
          strong: "#1d4ed8"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at top left, rgba(37, 99, 235, 0.12), transparent 35%), radial-gradient(circle at 85% 10%, rgba(14, 165, 233, 0.08), transparent 30%)"
      }
    }
  },
  plugins: []
};

export default config;
