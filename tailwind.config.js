/** @type {import('tailwindcss').Config} */
// Tokens follow PORTFOLIO-REDESIGN-PLAN section 2. Old names (ink-*, fg-2, fg-3) are kept as
// aliases so every component reads from the same small set of values.
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B0B0C', // page background
          900: '#0B0B0C',
          850: '#131315', // surface: cards, form
          800: '#1B1B1E', // hover on surface
        },
        fg: {
          DEFAULT: '#EDEDEF', // headings and body
          2: '#A1A1AA', // muted: meta and labels, about 7:1 on the background
          3: '#A1A1AA', // same muted value; nothing darker is used for text
        },
        line: '#232326', // card outlines and list dividers
        'line-strong': '#2E2E33', // secondary button border, hover outline
        accent: '#FF8A1F',
        positive: '#4cc38a',
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        h1: ['clamp(40px, 5.5vw, 64px)', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '600' }],
        h2: ['clamp(28px, 3.2vw, 40px)', { lineHeight: '1.15', letterSpacing: '-0.015em', fontWeight: '600' }],
        h3: ['20px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'h3-lg': ['22px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        lead: ['19px', { lineHeight: '1.55' }],
        body: ['17px', { lineHeight: '1.6' }],
        small: ['14px', { lineHeight: '1.5' }],
        stat: ['40px', { lineHeight: '1', fontWeight: '600' }],
      },
      maxWidth: {
        page: '1120px',
        measure: '62ch',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
