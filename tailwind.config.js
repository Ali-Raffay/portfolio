/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#000000',
          900: '#030303',
          850: '#0c0c0c',
          800: '#171717',
        },
        fg: {
          DEFAULT: '#ffffff',
          2: '#a8a8a8',
          3: '#767676',
        },
        line: 'rgba(255,255,255,0.09)',
        'line-strong': 'rgba(255,255,255,0.18)',
        accent: '#ff8a1f',
        positive: '#4cc38a',
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      maxWidth: {
        page: '1200px',
      },
    },
  },
  plugins: [],
}
