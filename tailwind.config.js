/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Segoe UI Variable"', '"Trebuchet MS"', 'sans-serif'],
        body: ['"Cascadia Code"', '"Segoe UI Variable"', '"Trebuchet MS"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

