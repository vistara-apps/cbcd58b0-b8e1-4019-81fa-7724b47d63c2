import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        // NFT Media Canvas Design System Colors
        primary: "hsl(230, 70%, 55%)", // Blue primary
        accent: "hsl(310, 80%, 70%)", // Pink accent
        bg: "hsl(220, 25%, 12%)", // Dark background
        surface: "hsl(220, 25%, 18%)", // Surface color
        "text-primary": "hsl(0, 0%, 95%)", // Light text
        "text-secondary": "hsl(0, 0%, 70%)", // Muted text
        border: "hsl(220, 25%, 25%)",
        destructive: "hsl(0, 75%, 60%)",
        success: "hsl(142, 76%, 45%)",
        warning: "hsl(38, 92%, 50%)",
        info: "hsl(199, 89%, 48%)",
      },
      fontSize: {
        // Typography scale
        display: ["text-5xl", "font-bold"],
        h1: ["text-4xl", "font-semibold"],
        h2: ["text-3xl", "font-semibold"],
        body: ["text-base", "font-normal", "leading-7"],
        caption: ["text-sm", "font-light"],
      },
      spacing: {
        // Spacing scale
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
        "3xl": "64px",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
      },
      boxShadow: {
        card: "0 4px 12px hsla(0, 0%, 0%, 0.1)",
        modal: "0 8px 32px hsla(0, 0%, 0%, 0.2)",
      },
      animation: {
        "fade-in": "fadeIn 0.25s ease-in-out",
        "slide-up": "slideUp 0.25s ease-out",
        "slide-down": "slideDown 0.25s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      transitionDuration: {
        fast: "150ms",
        base: "250ms",
        slow: "400ms",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.3, 0.5, 0.3, 1.0)",
      },
    },
  },
  plugins: [],
};
export default config;
