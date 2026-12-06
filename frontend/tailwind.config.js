/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#ff003c',
          dark: '#0a0a0a',
          gray: '#1a1a1a',
          gold: '#ffd700',
        }
      },
      boxShadow: {
        'neon-red': '0 0 15px rgba(255, 0, 60, 0.5)',
        'neon-gold': '0 0 10px rgba(255, 215, 0, 0.3)',
      }
    },
  },
  plugins: [],
}