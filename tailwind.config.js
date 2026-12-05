/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--rgb-background) / <alpha-value>)",
        foreground: "rgb(var(--rgb-foreground) / <alpha-value>)",
        muted: {
          DEFAULT: "rgb(var(--rgb-muted) / <alpha-value>)",
          foreground: "rgb(var(--rgb-muted-foreground) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "rgb(var(--rgb-primary) / <alpha-value>)",
          foreground: "rgb(var(--rgb-primary-foreground) / <alpha-value>)",
        },
        border: "var(--color-border)",
        dark: "#07080b",
        obsidian: "#07080b",
        prism: {
          blue: "#2A5BFF",
          magenta: "#FF2A85",
          gold: "#E6B800",
          teal: "#19C2B0",
          violet: "#B44CFF",
          cyan: "#1A9BD0",
          copper: "#C4763A",
        },
      },

      fontFamily: {
        sans: ['"Archivo Variable"', '"Archivo"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        display: ['"Archivo Variable"', '"Archivo"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },

      animation: {
        'noise': 'noise 0.5s steps(10) infinite',
        'marquee': 'marquee 20s linear infinite',
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },

      keyframes: {
        noise: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -5%)' },
          '20%': { transform: 'translate(-10%, 5%)' },
          '30%': { transform: 'translate(5%, -10%)' },
          '40%': { transform: 'translate(-5%, 15%)' },
          '50%': { transform: 'translate(-10%, 5%)' },
          '60%': { transform: 'translate(15%, 0)' },
          '70%': { transform: 'translate(0, 10%)' },
          '80%': { transform: 'translate(-15%, 0)' },
          '90%': { transform: 'translate(10%, 5%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        shimmer: {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(200%)' },
        },
      },
    },
  },
  plugins: [],
}
