/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#070C1E',
          800: '#0B132B',
          700: '#1C2541',
          600: '#2A365C',
        },
        cyan: {
          400: '#00E5FF',
          500: '#00B8D4',
        },
        emerald: {
          400: '#34D399',
          500: '#10B981',
        },
        crimson: {
          500: '#EF4444',
          600: '#DC2626',
        }
      }
    },
  },
  plugins: [],
}
