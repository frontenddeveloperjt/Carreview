/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0b1220',
        light: '#fff'
      }
    }
  },
  plugins: []
}
