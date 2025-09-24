/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 80%, 50%)',
        accent: 'hsl(30, 90%, 55%)',
        bg: 'hsl(210, 30%, 95%)',
        surface: 'hsl(210, 30%, 100%)',
        text: 'hsl(210, 30%, 10%)',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 30%, 10%, 0.10)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.25,0.8,0.25,1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.25,0.8,0.25,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}