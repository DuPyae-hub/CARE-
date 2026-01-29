/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'retro-red': '#DC2626',
        'retro-grey': '#6B7280',
        'retro-black': '#000000',
      },
    },
  },
  plugins: [],
}
