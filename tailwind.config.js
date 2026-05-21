/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Reutilizando as mesmas keys — todos os componentes
        // herdam automaticamente a nova paleta verde da DLH
        cronos: {
          gold: '#3DFF5E',
          'gold-light': '#7BFF9A',
          'gold-dark': '#1A8C2E',
          black: '#0A0A0A',
          dark: '#111111',
          'dark-2': '#181818',
          'dark-3': '#222222',
          silver: '#777777',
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
