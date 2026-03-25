/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        epic: {
          orange: '#FF7F50',
          light: '#fef9f7',
          gray: '#F8FAFC',
          accent: '#E2E8F0',
          dark: '#1E293B'
        }
      },
      fontFamily: {
        'header': ['Cinzel','serif'],
        'body': ['Inter','sans-serif'],
        'serif': ['Merriweather','serif']
      }
    }
  },
  plugins: [],
}

