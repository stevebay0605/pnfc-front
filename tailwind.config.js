/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");

module.exports = {
  darkMode: ["class"],
  content: [
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Charte graphique PNFC2025
        primary: {
          DEFAULT: "#0055A4",
          dark: "#004080",
          light: "#1a6fc2",
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          500: "#0055A4",
          600: "#004080",
          700: "#003366",
        },
        accent: {
          DEFAULT: "#F58220",
          dark: "#d96f12",
          light: "#ff9a40",
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          500: "#F58220",
          600: "#d96f12",
        },

        // Neutrals
        surface: {
          light: "#f8fafc",
          white: "#ffffff",
          sunken: "#f1f5f9",
          elevated: "#ffffff",
        },

        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",

        secondary: {
          DEFAULT: "#F58220",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },

      fontFamily: {
        sans: [
          "Lexend",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },

      borderRadius: {
        card: "12px",
        button: "8px",
        input: "8px",
      },

      boxShadow: {
        card: "0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.08)",
        "card-hover":
          "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
        button: "0 4px 14px 0 rgb(0 85 164 / 0.25)",
        "button-accent": "0 4px 14px 0 rgb(245 130 32 / 0.25)",
      },

      transitionDuration: {
        default: "200ms",
      },

      animation: {
        fadeIn: "fadeIn 0.3s ease-out",
        slideUp: "slideUp 0.4s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },

      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },

  plugins: [require("daisyui"), require("tailwindcss-animate")],

  daisyui: {
    themes: [
      {
        pnfc: {
          primary: "#0055A4",
          secondary: "#F58220",
          accent: "#F58220",
          neutral: "#1e293b",
          "base-100": "#ffffff",
          "base-200": "#f8fafc",
          "base-300": "#f1f5f9",
          info: "#0284c7",
          success: "#059669",
          warning: "#d97706",
          error: "#dc2626",
        },
      },
    ],
    base: true,
    styled: true,
    utils: true,
    prefix: "",
    logs: false,
    themeRoot: ":root",
  },
};
