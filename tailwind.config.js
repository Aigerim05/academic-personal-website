/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF8F3",
        charcoal: "#303030",
        cobalt: {
          DEFAULT: "#405779",
          dark: "#2E4258",
        },
        persimmon: {
          DEFAULT: "#CB6940",
          dark: "#A34E2C",
        },
        parchment: "#D8CEB5",
      },
      fontFamily: {
        sans: ["Poppins", "Montserrat", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1100px",
      },
    },
  },
  plugins: [],
};
