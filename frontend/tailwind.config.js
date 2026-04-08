/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0F19',
        surface: 'rgba(255, 255, 255, 0.05)',
        surfaceBorder: 'rgba(255, 255, 255, 0.1)',
        primary: {
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        accent: {
          blue: '#3B82F6',
          cyan: '#06B6D4',
          pink: '#EC4899',
        },
        sentiment: {
          pos: '#22c55e',
          neu: '#3b82f6',
          neg: '#ef4444'
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '100% 0' },
          '100%': { backgroundPosition: '-100% 0' },
        }
      }
    },
  },
  plugins: [],
}
