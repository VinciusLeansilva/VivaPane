/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          DEFAULT: '#3E2723',
          dark: '#2A1A17',
          light: '#5D4037',
        },
        wheat: {
          DEFAULT: '#D4A359',
          light: '#E6BF83',
          dark: '#B8863B',
        },
        cream: {
          DEFAULT: '#FAF6F0',
          warm: '#F3ECE1',
          card: '#FFFFFF',
        },
        terracotta: {
          DEFAULT: '#A14F30',
          hover: '#8A3F24',
          light: '#F7E7E1',
        },
        ink: {
          DEFAULT: '#1F1A17',
          muted: '#5C514B',
        },
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        artisan: '0 12px 32px -8px rgba(62, 39, 35, 0.10)',
        warm: '0 20px 45px -12px rgba(62, 39, 35, 0.16)',
      },
    },
  },
  plugins: [],
};
