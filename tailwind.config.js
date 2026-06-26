/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F2EC',      // page background
        sand: '#ECE4D8',       // alt section background
        ink: '#1C1A17',        // near-black text
        muted: '#645C52',      // secondary text (WCAG AA on ivory + sand)
        mauve: '#8A4E50',      // accent (rose-taupe, WCAG AA)
        line: '#E0D6C8',       // hairline borders
        sale: '#B23A2E',       // sale price red
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Jost', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.22em',
      },
      maxWidth: {
        site: '1320px',
      },
    },
  },
  plugins: [],
}
