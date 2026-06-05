/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 30px 100px rgba(0,0,0,0.25)'
      }
    }
  },
  plugins: []
};
