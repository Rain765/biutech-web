/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['PingFang SC', 'sans-serif'],
      },
      screens: {
        'xl': '1280px',
        '2xl': '1440px',
      },
    },
  },
  plugins: [],
}
