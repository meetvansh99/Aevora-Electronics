/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        jade: {
          50: '#F0F4ED',  // Main BG
          100: '#E2ECE0',
          200: '#BFD8C1', // Secondary/Cards
          300: '#9CC0A0',
          400: '#7AA880',
          500: '#5E8E6D',
          600: '#4E7E5D', // Primary Text/Accent
          700: '#3E654A',
          800: '#2F4C38',
          900: '#1F3325',
          950: '#101A13',
        },
        glass: {
          100: 'rgba(255, 255, 255, 0.2)', // More opaque for light mode
          200: 'rgba(255, 255, 255, 0.4)',
          border: 'rgba(78, 126, 93, 0.1)', // Jade border
          dark: 'rgba(240, 244, 237, 0.6)',
        }
      },
      boxShadow: {
        glass: '0 20px 50px rgba(0, 0, 0, 0.3)',
      }
    },
  },
  plugins: [],
}