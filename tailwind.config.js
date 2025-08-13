/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'din': ['Inter', 'sans-serif'], // Using Inter as fallback for PF DIN
      },
      colors: {
        'crossfit-blue': '#075dc6',
        'crossfit-blue-dark': '#046ed8',
        'crossfit-black': '#1a1a1a',
      }
    },
  },
  plugins: [],
} 