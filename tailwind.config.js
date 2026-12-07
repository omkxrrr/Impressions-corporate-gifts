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
          light: '#38BDF8',
          DEFAULT: '#0072B6', // Impressions Brand Blue
          dark: '#005691',
          hover: '#0284C7',
        },
        accent: {
          light: '#38BDF8',
          soft: '#0284C7',
          DEFAULT: '#0072B6',
          dark: '#0A3D62',
          hover: '#0284C7',
        },
        navy: {
          DEFAULT: '#0A1E36',
          accent: '#0A2540',
        },
        dark: {
          DEFAULT: '#313131',
          surface: '#222222',
          card: '#0A1E36',
          border: '#E2E8F0',
        },
        lavender: {
          50: '#F4F9FD',
          100: '#EFF6FC',
          200: '#E1EFFA',
        },
        blush: {
          50: '#EEF5FB',
          100: '#E2EEF7',
        }
      },
      fontFamily: {
        display: ['"Outfit"', 'sans-serif'],
        poppins: ['"Poppins"', 'sans-serif'],
        serif: ['"Outfit"', 'sans-serif'],
        sans: ['"Nunito"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
