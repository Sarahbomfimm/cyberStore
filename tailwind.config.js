/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#0f172a',
          light: '#1e293b',
          primary: '#06b6d4', // Cyan neon
          secondary: '#8b5cf6', // Purple neon
          accent: '#f43f5e', // Pink/Red for alerts
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Orbitron', 'sans-serif'], // Uma fonte futurista
      }
    },
  },
  plugins: [],
}
