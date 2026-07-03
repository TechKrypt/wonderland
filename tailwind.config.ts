import type { Config } from "tailwindcss";

/**
 * ─────────────────────────────────────────────────────────────
 *  DESIGN SYSTEM — Rotaract E-Club of Wonderland
 *  Colors, typography and radii are defined once here and
 *  consumed everywhere through Tailwind utility classes.
 * ─────────────────────────────────────────────────────────────
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        // Brand
        crimson: {
          DEFAULT: "#D91F5D", // Rotaract Crimson — primary
          50: "#FDF2F6",
          100: "#FBE4EC",
          200: "#F7C3D5",
          300: "#F193B4",
          400: "#E75589",
          500: "#D91F5D",
          600: "#C0154F",
          700: "#9E1141",
          800: "#821138",
          900: "#6E1232",
        },
        navy: {
          DEFAULT: "#1B2A41", // Dark Navy — secondary
          50: "#F2F5F9",
          100: "#E3E9F1",
          200: "#C2CFDF",
          300: "#93A9C5",
          400: "#5D7EA6",
          500: "#3C608A",
          600: "#2C4A70",
          700: "#243C5B",
          800: "#1B2A41",
          900: "#141F30",
        },
        gold: {
          DEFAULT: "#F4B400", // Accent
          light: "#FFDA6B",
          dark: "#C79200",
        },
        success: "#16A34A",
        background: "#FAFAFA",
        surface: "#FFFFFF",
        body: "#374151",
        muted: "#6B7280",
      },
      fontFamily: {
        heading: ["Poppins", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        stat: ["Manrope", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 5vw + 1rem, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 3.5vw + 1rem, 3.25rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.5rem, 2vw + 1rem, 2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)",
        "card-hover": "0 12px 24px -6px rgba(16, 24, 40, 0.12), 0 4px 8px -4px rgba(16, 24, 40, 0.06)",
        glow: "0 0 0 4px rgba(217, 31, 93, 0.12)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, rgba(20,31,48,0.92) 0%, rgba(27,42,65,0.85) 45%, rgba(217,31,93,0.55) 100%)",
        "cta-gradient": "linear-gradient(120deg, #1B2A41 0%, #243C5B 55%, #D91F5D 130%)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.25s ease-out",
        "accordion-up": "accordion-up 0.25s ease-out",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
