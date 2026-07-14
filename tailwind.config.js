/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#1A365D',
          50: '#EDF2F7',
          100: '#BEE3F8',
          500: '#2A5298',
          900: '#1A365D',
        },
        bronze: {
          DEFAULT: '#B8860B',
          dark: '#9A700A',
          light: '#D4A017',
        },
      },
    },
  },
  plugins: [],
};
