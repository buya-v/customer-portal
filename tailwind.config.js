/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0284C7', // Sky 600
        success: '#16A34A', // Green 600
        warning: '#D97706', // Amber 600
        site: '#F8FAFC',    // Slate 50
      },
      fontFamily: {
        main: ['Inter', 'sans-serif'],
      },
      spacing: {
        touch: '44px',
      },
      boxShadow: {
        card: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      }
    },
  },
  plugins: [],
}