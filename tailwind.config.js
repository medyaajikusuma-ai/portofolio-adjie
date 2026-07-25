/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#141B2E',      // primary text / headings
        slate2: '#5B6472',   // secondary text
        paper: '#FFFFFF',    // canvas
        mist: '#F4F7FE',     // soft surface
        sky: '#EAF1FF',      // hero tint
        brand: '#2F6BFF',    // primary blue accent
        brandDark: '#1E4FD6',
        brandSoft: '#E7EEFF',
        line: '#E6EAF2',     // borders
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,27,46,.05), 0 12px 30px rgba(20,27,46,.06)',
        soft: '0 10px 40px rgba(47,107,255,.14)',
      },
      borderRadius: {
        xl2: '1.5rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
