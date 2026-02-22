/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slate: {
          150: '#eef2f7'
        }
      },
      boxShadow: {
        card: '0 2px 10px rgba(15, 23, 42, 0.06)'
      }
    }
  },
  plugins: []
}
