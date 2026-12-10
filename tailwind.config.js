/** @type {import('tailwindcss').Config} */

/*
 * PALETTE PROVENANCE
 *
 * Taken from Navin's own published Canva site (nsookhanfinancialconsultant
 * .my.canva.site), read on 10 December 2026, so the rebuilt site carries the
 * same brand as the page his existing contacts have already seen:
 *
 *   #0E1318  the near-black used behind the hero and the bio section
 *   #FF9040  the single orange accent (service highlight, CTA band, callout)
 *
 * Everything else here is derived from those two. The Canva page used the
 * orange for large display text on white, which fails WCAG AA at body sizes,
 * so the ramp below adds darker steps: `ember-700` (#A8450A) carries 5.9:1 on
 * white and is the only orange used for text on a light background. The pure
 * #FF9040 is reserved for dark surfaces (8.2:1 on #0E1318) and for decoration.
 *
 * `signal` is the one colour NOT from Canva. It marks genuinely AI-driven
 * surfaces — the agent, auto-categorisation, anomaly detection — so "this part
 * is the AI" is a visual fact rather than a claim in the copy. Used sparingly.
 */

module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './content/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Text on light surfaces.
        ink: {
          DEFAULT: '#0B1218',
          muted: '#44525E',
          soft: '#6B7A87',
        },

        // Dark surfaces. `night-900` is Canva's exact hero colour.
        night: {
          950: '#070A0D',
          900: '#0E1318',
          800: '#161D25',
          700: '#1F2932',
          600: '#2C3845',
          500: '#3E4C5A',
          400: '#5C6C7B',
          300: '#8A99A6',
          200: '#B9C4CD',
          100: '#DCE3E9',
          50: '#F2F5F8',
        },

        // The Canva orange, extended into a usable ramp.
        ember: {
          50: '#FFF4EC',
          100: '#FFE4D1',
          200: '#FFC9A5',
          300: '#FFAD73',
          400: '#FF9040', // Canva exact — dark surfaces and decoration only
          500: '#F68712', // exact orange from the supplied SookhanBooks logo
          600: '#D25A09',
          700: '#A8450A', // 5.9:1 on white — the only orange for body text
          800: '#7E340A',
          900: '#5C2708',
        },

        /*
         * The other two colours in the supplied SookhanBooks logo. Available
         * as tokens so anything placed next to the mark can match it exactly,
         * rather than being eyeballed. Not yet applied across the site — that
         * is a design decision, not a tidy-up.
         */
        leaf: {
          300: '#7ED957', // the light green inside the $ device
          500: '#4DBD15', // the dominant green of the front banknote
          700: '#2F7A08', // darkened for text on white (AA)
        },
        indigo: {
          500: '#2E3192', // the wordmark colour
          700: '#232573',
        },

        // AI-specific accent. Not from Canva; marks machine-driven surfaces.
        signal: {
          400: '#56D4F5',
          500: '#22B8E0',
          600: '#0E90B5',
          700: '#0B7291', // 5.0:1 on white
        },

        surface: '#F7F9FB',
        line: '#E2E8EE',
        'line-dark': '#263039',
      },

      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },

      maxWidth: {
        content: '75rem',
        prose: '44rem',
      },

      boxShadow: {
        card: '0 1px 2px rgba(11, 18, 24, 0.04), 0 8px 24px -12px rgba(11, 18, 24, 0.16)',
        lift: '0 2px 4px rgba(11, 18, 24, 0.06), 0 18px 40px -18px rgba(11, 18, 24, 0.26)',
        // Warm lift used on the dark AI surfaces.
        glow: '0 0 0 1px rgba(255, 144, 64, 0.16), 0 18px 50px -20px rgba(255, 144, 64, 0.35)',
        'glow-signal': '0 0 0 1px rgba(86, 212, 245, 0.18), 0 18px 50px -20px rgba(34, 184, 224, 0.32)',
      },

      backgroundImage: {
        'grad-ember': 'linear-gradient(135deg, #FF9040 0%, #F57318 55%, #D25A09 100%)',
        'grad-night': 'linear-gradient(165deg, #161D25 0%, #0E1318 55%, #070A0D 100%)',
        'grad-signal': 'linear-gradient(135deg, #56D4F5 0%, #22B8E0 100%)',
      },

      keyframes: {
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
      },

      animation: {
        'rise-in': 'rise-in 0.5s ease-out both',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
