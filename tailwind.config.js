/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#1F4E79',
          accent: '#2E75B6',
          background: '#F5F9FD',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(31, 78, 121, 0.12)',
      },
    },
  },
  plugins: [],
}


