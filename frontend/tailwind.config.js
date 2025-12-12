/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs principales - Inspirées du Bénin
        primary: {
          50: '#e8f5e8',
          100: '#c5e6c4',
          200: '#9ed69d',
          300: '#77c676',
          400: '#5ab959',
          500: '#259B24', // Couleur principale
          600: '#1B7A1A',
          700: '#156515',
          800: '#104f10',
          900: '#0a3a0a',
        },
        secondary: {
          50: '#fffce5',
          100: '#fff8bf',
          200: '#fff394',
          300: '#ffee69',
          400: '#ffe433',
          500: '#FFD700', // Or/Jaune
          600: '#d4b300',
          700: '#a98f00',
          800: '#7e6b00',
          900: '#534700',
        },
        accent: {
          50: '#fdf2f0',
          100: '#fbe5e1',
          200: '#f6c6bf',
          300: '#f1a79d',
          400: '#ec897a',
          500: '#E84118', // Rouge accent
          600: '#d63815',
          700: '#b23011',
          800: '#8e260e',
          900: '#6a1d0a',
        },
        benin: {
          green: '#259B24',
          yellow: '#FFD700',
          red: '#E84118',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #259B24 0%, #1B7A1A 100%)',
        'gradient-hero': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-benin': 'linear-gradient(135deg, #259B24 0%, #FFD700 100%)',
        'gradient-card': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      },
      boxShadow: {
        'soft': '0 2px 4px rgba(0,0,0,0.05)',
        'medium': '0 4px 12px rgba(0,0,0,0.08)',
        'large': '0 12px 28px rgba(0,0,0,0.12)',
        'xl': '0 20px 40px rgba(0,0,0,0.15)',
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '24px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    require('daisyui'),
    require('@tailwindcss/typography'),
  ],
  daisyui: {
    themes: [
      {
        hope: {
          "primary": "#259B24",
          "primary-content": "#ffffff",
          "secondary": "#FFD700",
          "secondary-content": "#1a202c",
          "accent": "#E84118",
          "accent-content": "#ffffff",
          "neutral": "#1a202c",
          "neutral-content": "#ffffff",
          "base-100": "#ffffff",
          "base-200": "#f7fafc",
          "base-300": "#edf2f7",
          "base-content": "#1a202c",
          "info": "#3b82f6",
          "info-content": "#ffffff",
          "success": "#259B24",
          "success-content": "#ffffff",
          "warning": "#FFD700",
          "warning-content": "#1a202c",
          "error": "#E84118",
          "error-content": "#ffffff",
        },
      },
      "light",
      "dark",
    ],
    defaultTheme: "hope",
  },
}
