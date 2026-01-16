/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#8B1E3F',
          salmon: '#F06C75',
          teal: '#2C8C99',
          lightblue: '#89C2D9',
          lime: '#CBEF43',
          purple: '#8E559E',
          dark: '#0F0F0F',
          cream: '#F5F5F0',
        }
      },
    },
  },
  plugins: [],
}
