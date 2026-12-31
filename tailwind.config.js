/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: "#4B0082",
          DEFAULT: "#6A0DAD",
          bright: "#8B2BE2",
          soft: "#B56CFF",
          lavender: "#EDE2FF",
        },
        night: {
          DEFAULT: "#07040D",
          panel: "#100A1E",
          card: "#150E26",
          line: "rgba(181, 108, 255, 0.18)",
        },
        ink: {
          DEFAULT: "#F5F0FF",
          muted: "#B9AED6",
        },
        paper: "#07040D",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 24px 60px -28px rgba(0, 0, 0, 0.85)",
        lift: "0 34px 80px -28px rgba(139, 43, 226, 0.55)",
        glow: "0 0 90px -18px rgba(139, 43, 226, 0.65)",
      },
      borderRadius: {
        card: "1.5rem",
      },
      maxWidth: {
        site: "80rem",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
