/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220, 20%, 10%)',
        'accent': 'hsl(130, 60%, 60%)',
        'primary': 'hsl(210, 80%, 50%)',
        'surface': 'hsl(220, 20%, 15%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
        'purple': {
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95'
        }
      },
      borderRadius: {
        'xl': '24px',
        'lg': '12px',
        'md': '8px',
        'sm': '4px'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px'
      },
      boxShadow: {
        'modal': '0 10px 30px hsla(0, 0%, 0%, 0.3)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
      },
      backdropBlur: {
        'glass': '4px'
      }
    },
  },
  plugins: [],
}