/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cronos: {
          gold: '#C9A94A',
          'gold-light': '#E8C97A',
          'gold-dark': '#8B6914',
          black: '#0D0D0D',
          dark: '#111111',
          'dark-2': '#1A1A1A',
          'dark-3': '#242424',
          silver: '#B8B8B8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
