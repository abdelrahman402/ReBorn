/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary brand colors from the bakery design
        primary: {
          DEFAULT: '#C17A3A', // Orange/brown from buttons and active states
          dark: '#A86830',
          light: '#D99554',
        },
        accent: {
          DEFAULT: '#E8DCC8', // Beige background
          dark: '#D4C4AC',
          light: '#F2EBE0',
        },
        background: {
          DEFAULT: '#FAFAFA',
          card: '#FFFFFF',
          sidebar: '#F5F5F5',
        },
        text: {
          primary: '#1A1A1A',
          secondary: '#666666',
          muted: '#999999',
        },
        border: {
          DEFAULT: '#E0E0E0',
          focus: '#C17A3A',
        },
      },
      borderRadius: {
        card: '20px',
        'card-sm': '12px',
        pill: '24px',
        input: '12px',
        button: '8px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 4px 16px rgba(0, 0, 0, 0.12)',
        sidebar: '2px 0 8px rgba(0, 0, 0, 0.05)',
      },
      spacing: {
        sidebar: '80px',
        'cart-sidebar': '320px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}