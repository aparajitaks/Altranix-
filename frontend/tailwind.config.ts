import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "var(--navy-900)",
          700: "var(--navy-700)",
        },
        brand: {
          600: "var(--blue-600)",
          500: "var(--blue-500)",
          400: "var(--sky-400)",
          300: "var(--cyan-300)",
          teal: "var(--teal-500)",
        },
        surface: {
          bg: "var(--bg)",
          DEFAULT: "var(--surface)",
          border: "var(--border)",
        },
        ink: {
          DEFAULT: "var(--text)",
          muted: "var(--muted)",
        },
        semantic: {
          success: "var(--success)",
          warning: "var(--warning)",
          danger: "var(--danger)",
        },
      },
      fontFamily: {
        heading: ["var(--font-manrope)", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(6, 35, 75, 0.06), 0 1px 4px 0 rgba(0, 92, 185, 0.04)",
        "card-hover":
          "0 12px 32px -4px rgba(6, 35, 75, 0.12), 0 2px 8px 0 rgba(0, 185, 223, 0.08)",
        header: "0 2px 16px rgba(6, 35, 75, 0.07)",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #06234B 0%, #005CB9 55%, #00B9DF 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
