/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bento-bg': '#F5F5F7',
        'bento-card': '#FFFFFF',
        'text-primary': '#1d1d1f',
        'text-secondary': '#6e6e73',
        'neo-pink': '#FF6B6B',
        'neo-blue': '#4ECDC4',
        'neo-yellow': '#FFE66D',
        'neo-bg': '#f0f0f0',
      },
      fontFamily: {
        'sans': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'soft-lg': '0 4px 16px rgba(0, 0, 0, 0.06), 0 2px 4px rgba(0, 0, 0, 0.08)',
        'neo': '4px 4px 0px 0px #000',
        'neo-pressed': '2px 2px 0px 0px #000',
      },
    },
  },
  plugins: [],
}

