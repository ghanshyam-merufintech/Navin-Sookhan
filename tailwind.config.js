/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './content/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ASSUMPTION: brand colour not supplied. Primary is a deep navy that
        // holds WCAG AA contrast on white at every weight used below;
        // `accent` is the blue used for links and focus rings.
        ink: {
          DEFAULT: '#0B1B2B',
          muted: '#44596C',
          soft: '#6B7F91',
        },
        brand: {
          50: '#EEF4FB',
          100: '#D7E6F5',
          200: '#AECCEB',
          300: '#7FADDD',
          400: '#4A86C7',
          500: '#1F62A8',
          600: '#154C85',
          700: '#103C69',
          800: '#0C2E51',
          900: '#09233E',
        },
        accent: {
          DEFAULT: '#1B5FBF',
          dark: '#134A99',
        },
        surface: '#F5F8FC',
        line: '#DCE5EF',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        content: '72rem',
        prose: '44rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(11, 27, 43, 0.04), 0 8px 24px -12px rgba(11, 27, 43, 0.18)',
        lift: '0 2px 4px rgba(11, 27, 43, 0.06), 0 18px 40px -18px rgba(11, 27, 43, 0.28)',
      },
    },
  },
  plugins: [],
};
