/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{html,js}',
  ],
  safelist: [
    'from-brand-600',
    'via-brand-500',
    'to-cyan-400',
    'shadow-brand-600/30',
    'from-brand-600',
    'to-cyan-400',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        surface: {
          950: '#020617',
          900: '#0f172a',
          800: '#1e293b',
          750: '#243347',
          700: '#334155',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
}