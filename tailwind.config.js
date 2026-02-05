/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        dental: {
          green: '#4CAF50',
          yellow: '#FFF9C4',
          blue: '#E3F2FD',
          purple: '#F3E5F5',
          orange: '#FFE0B2',
          gray: '#F5F5F5',
        },
        status: {
          confirmed: '#4CAF50',
          pending: '#FF9800',
          cancelled: '#F44336',
          completed: '#2196F3',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
