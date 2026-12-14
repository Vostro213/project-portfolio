/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        bg: '#080e1c',
        'bg-panel': '#111827',
        accent: '#0284c7',
        cyan: '#00b0d7',
        purple: '#c174cd',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(.22,1,.36,1)',
      },
    },
  },
  plugins: [],
}
