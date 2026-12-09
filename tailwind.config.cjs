/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F4F1FF",
          100: "#EAE4FF",
          200: "#D7CDFE",
          300: "#B8A5FD",
          400: "#9476FA",
          500: "#734DF6",
          600: "#5E3CE8",
          700: "#4F2ED1",
          800: "#4025AA",
          900: "#35218A",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Outfit"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 14px rgba(24, 24, 48, 0.04)",
        nav: "0 4px 20px rgba(24, 24, 48, 0.05)",
        purple: "0 8px 24px rgba(94, 60, 232, 0.28)",
      },
    },
  },
  plugins: [],
};
