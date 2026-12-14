import ClickSpark from './ClickSpark'

// Each call-to-action gets its own click burst, so every button feels different.
const ORANGE = ['#FF8A1F', '#FFB066', '#FF6A00']
const WARM = ['#FF8A1F', '#EDEDEF']
const GREEN = ['#4cc38a', '#FF8A1F', '#EDEDEF']

const PRESETS = {
  // Nav "Get in touch": twinkling stars
  nav: { shape: 'star', sparkColor: WARM, sparkCount: 6, sparkSize: 12, sparkRadius: 34, duration: 650, glow: 0.6, randomness: 0.4 },
  // Mobile menu CTA: confetti dots that fall
  navMobile: { shape: 'dot', sparkColor: ORANGE, sparkCount: 16, sparkWidth: 3, sparkRadius: 46, duration: 800, gravity: 0.8, randomness: 0.7 },
  // Hero primary: glowing comets with a shock ring
  heroPrimary: { shape: 'streak', sparkColor: ORANGE, sparkCount: 10, sparkSize: 18, sparkWidth: 3, sparkRadius: 56, duration: 650, glow: 0.8, ring: true, randomness: 0.3 },
  // Hero "See case studies": a spring-loaded star of lines
  heroSecondary: { shape: 'line', sparkColor: '#EDEDEF', sparkCount: 10, sparkSize: 12, sparkRadius: 36, duration: 600, easing: 'spring', randomness: 0 },
  // Contact "Book a call": big stars with a ring
  book: { shape: 'star', sparkColor: ORANGE, sparkCount: 8, sparkSize: 16, sparkRadius: 48, duration: 750, glow: 0.7, ring: true },
  // Contact email: streaks fanning upward
  email: { shape: 'streak', sparkColor: WARM, sparkCount: 7, sparkSize: 16, sparkRadius: 52, duration: 600, spread: 120, direction: 0, glow: 0.4 },
  // Form "Send message": a celebration of dots and lines that falls away
  submit: { shape: 'dot', sparkColor: GREEN, sparkCount: 24, sparkWidth: 3, sparkRadius: 64, duration: 900, gravity: 1, ring: true, randomness: 0.8 },
  // Work "Read the build": quick sideways lines, pointing right
  build: { shape: 'line', sparkColor: ORANGE, sparkCount: 5, sparkSize: 14, sparkRadius: 40, duration: 450, spread: 90, direction: 90, randomness: 0.2 },
  // Project modal "Live site": dots in a ring
  live: { shape: 'dot', sparkColor: WARM, sparkCount: 12, sparkWidth: 2.5, sparkRadius: 38, duration: 600, ring: true, glow: 0.5 },
}

// Wraps one button. className sets the wrapper's display and width (inline by default).
export const Spark = ({ variant, className = 'inline-flex', children }) => (
  <ClickSpark {...PRESETS[variant]} className={className} style={{ width: undefined, height: undefined }}>
    {children}
  </ClickSpark>
)
