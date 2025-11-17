/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#ec7f13',
        'background-light': '#f8f7f6',
        'background-dark': '#221910',
        'text-light': '#1b140d',
        'text-dark': '#f8f7f6',
        'accent-terracotta': '#E2725B',
        'accent-sage': '#B2AC88',
        'accent-teal': '#008080',
        'ev-bg': '#F5F5DC',
        'ev-text-dark': '#3D2B1F',
        'ev-accent': '#E2725B',
        'ev-accent-muted': '#DAA520',
        'ev-olive': '#808000',
        'ev-slate': '#708090',
        'ev-sand': '#C2B280',
        'accent-light': '#2F4F4F',
        'accent-dark': '#a3d9d9',
        'subtle-light': '#D2B48C',
        'subtle-dark': '#5c4a3a',
        'text-light': '#1b140d',
        'subtle-light-new': '#9a734c',
        'subtle-dark-new': '#a39586',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
};
