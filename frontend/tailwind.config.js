/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // We will toggle 'dark' class on html
  theme: {
    extend: {
      colors: {
        bunnings: {
          green: '#0D522C', // Bunnings primary green
          light: '#E6F4EA',
          red: '#DA291C', // Bunnings red
        }
      }
    },
  },
  plugins: [],
}
