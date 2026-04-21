/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Tahoma", "Arial", "sans-serif"]
      },
      colors: {
        ink: "#111827",
        muted: "#5b6472",
        line: "#e7ebf0",
        paper: "#ffffff",
        soft: "#f7f9fb",
        mint: "#0c6a69",
        brass: "#a47524"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(17, 24, 39, 0.08)",
        card: "0 10px 30px rgba(17, 24, 39, 0.06)"
      }
    }
  },
  plugins: []
};
