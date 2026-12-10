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
 * `indigo` and `leaf` are the other two colours of the SookhanBooks logo,
 * supplied by the client on 10 December 2026 and sampled from the artwork
 * itself. Each has one job, so the palette stays legible:
 *
 *   ember   ACTION       buttons, CTAs, the things to click
 *   indigo  BRAND / AI   machine-driven surfaces — the agent,
 *                        auto-categorisation, anomaly detection — so "this
 *                        part is the AI" is a visual fact, not a copy claim
 *   leaf    AFFIRMATIVE  ticks, "included", settled, confirmed
 *
 * Indigo replaced an invented cyan that appeared in no brand asset. Read each
 * ramp's own note before using it: the logo's green and orange are both too
 * light to carry meaning on white, and the ramps say which steps may.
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
         * INDIGO — the logo's wordmark colour, extended into a ramp.
         *
         * This deliberately overrides Tailwind's built-in `indigo`, which is
         * unused here. Indigo carries the brand and marks machine-driven
         * surfaces; it replaced an invented cyan that appeared in no brand
         * asset. At 10.7:1 on white it is the most versatile colour we have —
         * safe for body text and as a filled surface with white text on it.
         */
        indigo: {
          50: '#EFEFF8',
          100: '#DBDCF0',
          200: '#BCBDE3',
          300: '#9193D0',
          400: '#6165B4',
          500: '#2E3192', // logo exact — 10.7:1 on white
          600: '#282A7E',
          700: '#232573', // 13.3:1 on white
          800: '#1B1D5C',
          900: '#141545',
        },

        /*
         * LEAF — the logo's green, extended into a ramp.
         *
         * Reserved for affirmative meaning: ticks, "included", confirmation.
         * In an accounting context green reads as money and as "this is
         * settled", so it is never used for a neutral decorative accent.
         *
         * CONTRAST WARNING. The logo's own green (500) is 2.4:1 on white and
         * its light green (300) is 1.8:1. Both fail even the 3:1 required of
         * meaningful non-text UI, so neither may carry meaning on a light
         * surface — they are fills and decoration only. A tick or any icon
         * that means something uses 700 (5.4:1); 600 (3.8:1) is the floor for
         * large shapes.
         */
        leaf: {
          50: '#F1FBEA',
          100: '#DEF5CE',
          200: '#BFEBA3',
          300: '#7ED957', // logo exact, light — decoration only (1.8:1)
          400: '#63CB33',
          500: '#4DBD15', // logo exact — decoration only (2.4:1)
          600: '#3D9611', // 3.8:1 — large non-text shapes only
          700: '#2F7A08', // 5.4:1 — the only green for icons and text
          800: '#255F06',
          900: '#1C4705',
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
      },

      backgroundImage: {
        'grad-ember': 'linear-gradient(135deg, #FF9040 0%, #F68712 55%, #D25A09 100%)',
        'grad-night': 'linear-gradient(165deg, #161D25 0%, #0E1318 55%, #070A0D 100%)',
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
