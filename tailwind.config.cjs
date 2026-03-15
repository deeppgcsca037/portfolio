/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "Inter", "sans-serif"]
      },
      colors: {
        "ds-bg": "#050816",
        "ds-card": "rgba(15,23,42,0.85)",
        "ds-accent": "#38bdf8"
      },
      boxShadow: {
        glow: "0 0 40px rgba(56,189,248,0.45)"
      },
      backdropBlur: {
        xs: "2px"
      }
    }
  },
  plugins: []
};
