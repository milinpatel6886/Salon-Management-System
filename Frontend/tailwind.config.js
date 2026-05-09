/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#c9a96e',
        dark: '#1c1915',
        light: '#f5f0e8',
      },
    },
  },
  plugins: [],
}
