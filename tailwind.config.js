/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0B2E6B', 700: '#123F8F', 50: '#EEF3FC' },
        accent: { DEFAULT: '#C2410C', dark: '#9A3412' },
      },
      boxShadow: { soft: '0 8px 30px -12px rgba(11,46,107,.22)', lift: '0 18px 40px -14px rgba(11,46,107,.35)' },
    },
  },
  plugins: [],
}
