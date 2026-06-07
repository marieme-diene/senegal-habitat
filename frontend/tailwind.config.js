/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary:   { DEFAULT: '#16a34a', light: '#22c55e', dark: '#15803d', pale: '#dcfce7' },
        secondary: { DEFAULT: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
        accent:    { DEFAULT: '#0ea5e9', light: '#38bdf8', dark: '#0284c7' },
      },
      fontFamily: {
        sans:    ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
