/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",     // watch all html files in your project
    "./js/**/*.js", // and all js files
  ],
  theme: {
    extend: {
      colors: {
        dark: "#111",
        light: "#f5f5f5",
        redmain: "#b22222",
      },
      fontFamily: {
        sans: ['Segoe UI', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
