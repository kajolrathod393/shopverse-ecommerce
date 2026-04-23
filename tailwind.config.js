/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fff0f3',
          100: '#ffe0e8',
          200: '#ffc0d1',
          300: '#ff91aa',
          400: '#ff5880',
          500: '#FF3F6C',
          600: '#ed1a52',
          700: '#c4003e',
          800: '#a3003a',
          900: '#8a0437',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body:    ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}