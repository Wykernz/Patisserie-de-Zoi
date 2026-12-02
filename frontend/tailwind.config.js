/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bakery: {
          50: '#fdf8f6',
          100: '#f9ebe4',
          200: '#f3d5c8',
          500: '#c26d4a',
          600: '#a85535',
          700: '#8a4328',
        },
      },
    },
  },
  plugins: [],
};