/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060F22',
          900: '#0A1F44',
          800: '#0D2751',
          700: '#123D91',
          600: '#1A4BA8',
        },
        royal: {
          600: '#2563EB',
          500: '#3B82F6',
          400: '#60A5FA',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F0D060',
          dark: '#B8962E',
        },
        surface: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out infinite 2s',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(37, 99, 235, 0.35)',
        'glow-gold': '0 0 40px rgba(212, 175, 55, 0.35)',
        'glow-green': '0 0 30px rgba(16, 185, 129, 0.3)',
        card: '0 4px 24px rgba(0,0,0,0.07)',
        'card-hover': '0 20px 56px rgba(0,0,0,0.14)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
