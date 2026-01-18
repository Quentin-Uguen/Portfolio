/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#457f76',
        'primary-light': '#e2f4f1',
      },
    },
  },
  plugins: [],
}