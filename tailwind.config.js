/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#050806',
        'surface-catalog': '#0b120d',
        'surface-card': '#121e16',
        'accent-shopify': '#008060',
        'accent-mint': '#10b981',
        'accent-cyan': '#06b6d4',
        'accent-amber': '#f59e0b',
        'border-emerald': '#1b3024',
      },
    },
  },
  plugins: [],
}
