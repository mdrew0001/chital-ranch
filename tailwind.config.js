/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.tsx', './components/**/*.tsx'],
  theme: {
    extend: {
      colors: {
        ranch: {
          navy: '#0f172a',
          charcoal: '#334155',
          gold: '#d97706',
          cream: '#f8fafc',
        },
      },
      fontFamily: {
        serif: ['Cinzel', 'serif'],
        sans: ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
