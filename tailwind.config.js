/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 日本スタイルのパステルカラー
        sakura: {
          50: '#FFF5F7',
          100: '#FFE4EB',
          200: '#FFC9D9',
          300: '#FFA8C5',
          400: '#FF87B1',
          500: '#FF669D',
          600: '#E5508A',
          700: '#CC3A77',
        },
        beige: {
          50: '#FDFBF7',
          100: '#FAF6EF',
          200: '#F5EDE0',
          300: '#EFE3D0',
          400: '#E9D9C0',
          500: '#E3CFB0',
          600: '#D4BF9F',
        },
        ivory: {
          50: '#FFFEF9',
          100: '#FFFDF3',
          200: '#FFFAE7',
          300: '#FFF7DB',
          400: '#FFF4CF',
          500: '#FFF1C3',
        },
        lavender: {
          50: '#F9F7FF',
          100: '#F3EEFF',
          200: '#E7DDFF',
          300: '#DBCCFF',
          400: '#CFBBFF',
          500: '#C3AAFF',
        },
      },
      fontFamily: {
        sans: ['Noto Sans JP', 'sans-serif'],
      },
      borderRadius: {
        'soft': '1rem',
        'softer': '1.5rem',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.06)',
        'softer': '0 8px 30px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
}
