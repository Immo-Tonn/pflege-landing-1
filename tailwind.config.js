/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4A3728',   // Кофейный
        secondary: '#8DAA91', // Шалфейный
        accent: '#7A967E',    // Темный шалфейный
        bgBase: '#FDF8F5',    // Кремовый фон
        coffeeLight: '#C0B4AB', // Пыльный кофе (ДЛЯ РАМКИ)
      },
      boxShadow: {
        'coffee': '0 20px 45px -10px rgba(74, 55, 40, 0.4)',
        'coffee-hover': '0 25px 50px 0 rgba(74, 55, 40, 0.6)',
      }
    },
  },
  plugins: [],
}
