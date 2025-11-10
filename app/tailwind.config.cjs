/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#5B6FFF',
          dark: '#4A5AE8',
          light: '#7A8FFF',
        },
        accent: {
          DEFAULT: '#00C2A8',
          dark: '#00A890',
          light: '#33D1BC',
        },
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
    },
  },
  plugins: [],
}