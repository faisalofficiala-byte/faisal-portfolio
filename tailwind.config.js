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
        ink: {
          DEFAULT: "#17103A",
          muted: "#4A4468",
        },
        paper: "#FBF9FF",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -24px rgba(75, 0, 130, 0.28)",
        lift: "0 28px 60px -24px rgba(75, 0, 130, 0.4)",
      },
      borderRadius: {
        card: "1.5rem",
      },
      maxWidth: {
        site: "72rem",
      },
    },
  },
  plugins: [],
};
