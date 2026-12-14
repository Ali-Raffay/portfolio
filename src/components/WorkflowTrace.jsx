import { useEffect, useRef, useState } from 'react'
import { CalendarCheck, Check, FileInput, GitBranch, MessageSquare, Tag, Timer } from 'lucide-react'

// One lead, start to finish. Plays step by step, holds on "booked", then replays.
// min = minutes since the lead came in, drives the timer in the footer.
const STEPS = [
  { icon: FileInput, kind: 'Trigger', title: 'Form submitted', meta: 'Dana Whitfield · Roof inspection', time: '09:14', min: 0 },
  { icon: Tag, kind: 'Action', title: 'Tag new-lead, move to Contacted', meta: 'Pipeline · Residential', time: '09:14', min: 0 },
  { icon: Timer, kind: 'Wait', title: 'Wait 2 minutes', meta: 'Business hours only', time: '09:16', min: 2 },
  { icon: MessageSquare, kind: 'SMS', title: '“Hi Dana, got your request. Does tomorrow morning work?”', meta: 'Delivered', time: '09:16', min: 2 },
  { icon: GitBranch, kind: 'If / else', title: 'Reply received', meta: '“Yes, 10:30 is good”', time: '09:21', min: 7 },
  { icon: CalendarCheck, kind: 'Booked', title: 'Thu 10:30 · Roof inspection', meta: 'Reminders at 24 h and 1 h', time: '09:21', min: 7 },
]

const STEP_MS = 1100 // time each step spends running
const HOLD_MS = 3600 // pause on the finished run before replaying
const LAST = STEPS.length - 1

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const WorkflowTrace = () => {
  // step = index of the running step; STEPS.length means the run is finished
  const [step, setStep] = useState(() => (prefersReducedMotion() ? STEPS.length : 0))
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  // Only play while the card is on screen
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true)
      return undefined
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || prefersReducedMotion()) return undefined
    const delay = step >= STEPS.length ? HOLD_MS : STEP_MS
    const t = setTimeout(() => setStep((s) => (s >= STEPS.length ? 0 : s + 1)), delay)
    return () => clearTimeout(t)
  }, [step, visible])

  const done = step >= STEPS.length
  const elapsed = STEPS[Math.min(step, LAST)].min

  return (
    <figure
      ref={ref}
      className="glass overflow-hidden rounded-xl"
      aria-label="A workflow: a form submission is tagged, texted after two minutes, replies, and is booked for Thursday 10:30, seven minutes after the lead came in"
    >
      <figcaption className="flex h-12 items-center border-b border-line px-5 text-small">
        <span className="font-medium text-fg">New lead → Booked</span>
      </figcaption>

      <ol className="px-5 py-4" aria-hidden="true">
        {STEPS.map((s, i) => {
          const isLast = i === LAST
          const state = i < step ? 'done' : i === step ? 'running' : 'pending'
          const Icon = s.icon
          const booked = isLast && state === 'done'
          return (
            <li
              key={s.kind}
              className={`relative flex gap-4 pb-3 transition-opacity duration-300 last:pb-0 ${
                state === 'pending' ? 'opacity-40' : 'opacity-100'
              }`}
            >
              {!isLast && (
                <span className="absolute bottom-0 left-4 top-9 w-px overflow-hidden bg-line-strong">
                  <span
                    className="block w-full bg-accent transition-[height] ease-out"
                    style={{ height: state === 'done' ? '100%' : '0%', transitionDuration: `${STEP_MS * 0.6}ms` }}
                  />
                </span>
              )}

              <span
                className={`relative flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${
                  booked
                    ? 'border-accent bg-accent text-ink-950'
                    : state === 'running'
                      ? 'border-accent/70 bg-accent/10 text-accent'
                      : state === 'done'
                        ? 'border-line-strong bg-ink-800 text-fg'
                        : 'border-line-strong bg-ink-800 text-fg-2'
                }`}
              >
                {state === 'running' && (
                  <span className="absolute -inset-px animate-ping rounded-lg border border-accent/60" />
                )}
                <Icon size={16} strokeWidth={1.5} />
                {state === 'done' && !isLast && (
                  <span className="absolute -bottom-1 -right-1 flex size-3.5 items-center justify-center rounded-full bg-positive text-ink-950">
                    <Check size={9} strokeWidth={3} />
                  </span>
                )}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-4 font-mono text-xs text-fg-2">
                  <span className={state === 'running' ? 'text-accent' : undefined}>
                    {s.kind}
                    {state === 'running' && ' · running'}
                  </span>
                  <span className="tabular">{state === 'pending' ? '--:--' : s.time}</span>
                </div>
                <p className="text-[15px] leading-6 text-fg">
                  {s.title} <span className="text-small text-fg-2">· {s.meta}</span>
                </p>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="flex h-12 items-center justify-between border-t border-line px-5 text-small">
        <span className="flex items-center gap-2 text-fg-2">
          <span className="relative flex size-2">
            {!done && <span className="absolute inset-0 animate-ping rounded-full bg-positive/70" />}
            <span className={`relative size-2 rounded-full ${done ? 'bg-accent' : 'bg-positive'}`} />
          </span>
          {done ? 'Lead to booked' : 'Running'}
        </span>
        <span className="tabular font-mono font-medium text-accent">{elapsed} min</span>
      </div>
    </figure>
  )
}
