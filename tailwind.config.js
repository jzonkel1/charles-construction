/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B0C0E', // near-black base
          900: '#0B0C0E',
          800: '#121417',
          700: '#191C20',
          600: '#23272D',
          500: '#2E333A',
        },
        steel: {
          400: '#8A929C',
          300: '#AEB5BD',
          200: '#CDD2D8',
          100: '#E7EAED',
        },
        brand: {
          red: '#D4232B',
          reddark: '#A5161D',
          blue: '#3B8FD4',
          bluedark: '#2C73B0',
        },
      },
      fontFamily: {
        display: ['Anton', 'Oswald', 'Impact', 'sans-serif'],
        head: ['Oswald', 'sans-serif'],
        body: ['Archivo', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.4), 0 10px 30px -12px rgba(0,0,0,0.55)',
        cardhover: '0 2px 4px rgba(0,0,0,0.5), 0 28px 50px -20px rgba(0,0,0,0.7)',
        red: '0 10px 30px -8px rgba(212,35,43,0.55)',
      },
      backgroundImage: {
        'metal': 'linear-gradient(180deg, #F4F6F8 0%, #C8CED5 38%, #8C939C 55%, #E4E8EC 78%, #AAB1B9 100%)',
      },
      keyframes: {
        'gridmove': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '60px 60px' },
        },
      },
      animation: {
        'gridmove': 'gridmove 18s linear infinite',
      },
    },
  },
  plugins: [],
}
