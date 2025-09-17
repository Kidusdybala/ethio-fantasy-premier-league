/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'fpl-bg': '#0b0d13',
        'fpl-panel': '#37003C',
        'fpl-surface': '#2b0f35',
        'fpl-border': '#4a1458',
        'fpl-accent': '#00FF87',
        'fpl-accent-contrast': '#37003C',
        'fpl-text': '#ffffff',
        'fpl-muted': '#a3a3a3',
        'fpl-pitch-top': '#2d6a4f',
        'fpl-pitch-bottom': '#1b4332',
      },
      fontFamily: {
        sans: [
          'Poppins',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'Noto Sans',
          'sans-serif',
          'Apple Color Emoji',
          'Segoe UI Emoji',
          'Segoe UI Symbol',
          'Noto Color Emoji',
        ],
      },
    },
  },
  plugins: [],
};