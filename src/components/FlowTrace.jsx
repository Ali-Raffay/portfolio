import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

// A horizontal (desktop) / vertical (mobile) chain of steps that lights up one node at a time
// when it scrolls into view. Used to show how each case-study system moves a contact along.
export const FlowTrace = ({ steps, label, tone = 'accent', loop = false }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: !loop, amount: 0.4 })
  const reduce = useReducedMotion()
  const [active, setActive] = useState(reduce ? steps.length : 0)

  useEffect(() => {
    if (reduce) {
      setActive(steps.length)
      return
    }
    if (!inView) return
    if (active >= steps.length) {
      if (!loop) return
      const t = setTimeout(() => setActive(0), 2600)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setActive((a) => a + 1), active === 0 ? 250 : 650)
    return () => clearTimeout(t)
  }, [active, inView, reduce, loop, steps.length])

  const dot = tone === 'warn' ? 'bg-[#e5484d]' : 'bg-accent'
  const ring = tone === 'warn' ? 'border-[#e5484d]/50 text-[#f0898c]' : 'border-accent/50 text-accent'

  return (
    <ol ref={ref} aria-label={label} className="grid gap-3 md:grid-cols-5 md:gap-0">
      {steps.map((s, i) => {
        const on = i < active
        const last = i === steps.length - 1
        return (
          <li key={s.label} className="relative flex gap-3 md:flex-col md:gap-0 md:pr-3">
            {!last && (
              <>
                <span className="absolute left-4 top-9 h-[calc(100%-12px)] w-px bg-line md:left-9 md:right-0 md:top-4 md:h-px md:w-auto" aria-hidden="true" />
                <span
                  className={`absolute left-4 top-9 h-[calc(100%-12px)] w-px origin-top md:left-9 md:right-0 md:top-4 md:h-px md:w-auto md:origin-left ${dot} transition-transform duration-500 ease-out`}
                  style={{ transform: `scale(${i < active - 1 || (on && last) ? 1 : 0})` }}
                  aria-hidden="true"
                />
              </>
            )}
            <span
              className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-lg border font-mono text-[11px] transition-colors duration-300 ease-out ${
                on ? `${ring} bg-ink-800` : 'border-line bg-ink-850 text-fg-3'
              }`}
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className={`min-w-0 pb-1 transition-opacity duration-300 md:mt-3 ${on ? 'opacity-100' : 'opacity-40'}`}>
              <p className="text-sm leading-5 text-fg">{s.label}</p>
              <p className="mt-0.5 text-[13px] leading-5 text-fg-2">{s.meta}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
