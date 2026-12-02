import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { CalendarCheck, FileInput, GitBranch, MessageSquare, Tag, Timer } from 'lucide-react'

// One lead, start to finish. Illustrates the workflow logic described in the bio.
const STEPS = [
  { icon: FileInput, kind: 'Trigger', title: 'Form submitted', meta: 'Dana Whitfield · Roof inspection', time: '09:14' },
  { icon: Tag, kind: 'Action', title: 'Tag new-lead, move to Contacted', meta: 'Pipeline · Residential', time: '09:14' },
  { icon: Timer, kind: 'Wait', title: 'Wait 2 minutes', meta: 'Business hours only', time: '09:16' },
  { icon: MessageSquare, kind: 'SMS', title: '“Hi Dana, got your request. Does tomorrow morning work?”', meta: 'Delivered', time: '09:16' },
  { icon: GitBranch, kind: 'If / else', title: 'Reply received', meta: '“Yes, 10:30 is good”', time: '09:21' },
  { icon: CalendarCheck, kind: 'Booked', title: 'Thu 10:30 · Roof inspection', meta: 'Reminders at 24h and 1h', time: '09:21' },
]

const STEP_MS = 1100
const HOLD_MS = 3200

export const WorkflowTrace = () => {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(reduce ? STEPS.length : 0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (reduce) {
      setActive(STEPS.length)
      return
    }
    if (!visible) return
    const done = active >= STEPS.length
    const t = setTimeout(() => setActive(done ? 0 : active + 1), done ? HOLD_MS : STEP_MS)
    return () => clearTimeout(t)
  }, [active, visible, reduce])

  const complete = active >= STEPS.length

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl border border-line bg-ink-850 shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
      role="img"
      aria-label="Example workflow: a form submission is tagged, texted after two minutes, replies, and is booked for Thursday 10:30, seven minutes after the lead came in"
    >
      <div className="flex h-12 items-center justify-between border-b border-line px-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-fg">New lead</span>
          <span className="text-fg-3">→</span>
          <span className="text-fg">Booked</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-fg-3">
          <span className="size-1.5 rounded-full bg-positive" aria-hidden="true" />
          Example run
        </div>
      </div>

      <ol className="p-4 sm:p-5" aria-hidden="true">
        {STEPS.map((s, i) => {
          const state = i < active ? 'done' : i === active ? 'current' : 'pending'
          const last = i === STEPS.length - 1
          const Icon = s.icon
          const isBooked = last && state === 'done'
          return (
            <li key={s.kind} className="relative flex gap-4 pb-4 last:pb-0">
              {!last && (
                <span className="absolute bottom-0 left-4 top-8 w-px bg-line">
                  <span
                    className="block h-full w-px origin-top bg-accent transition-transform duration-500 ease-out"
                    style={{ transform: `scaleY(${i < active ? 1 : 0})` }}
                  />
                </span>
              )}

              <span
                className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ease-out ${
                  isBooked
                    ? 'border-accent bg-accent text-ink-950'
                    : state === 'current'
                      ? 'border-accent/50 bg-ink-800 text-accent'
                      : state === 'done'
                        ? 'border-line-strong bg-ink-800 text-fg-2'
                        : 'border-line bg-ink-850 text-fg-3'
                }`}
              >
                <Icon size={16} strokeWidth={1.5} />
              </span>

              <div
                className={`min-w-0 flex-1 pt-0.5 transition-opacity duration-300 ease-out ${
                  state === 'pending' ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs text-fg-3">{s.kind}</span>
                  <span className="tabular font-mono text-xs text-fg-3">{s.time}</span>
                </div>
                <p className="mt-1 text-sm leading-5 text-fg">{s.title}</p>
                <p className="mt-0.5 text-[13px] leading-5 text-fg-2">{s.meta}</p>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="flex h-12 items-center justify-between border-t border-line px-4 font-mono text-xs">
        <span className="text-fg-3">Lead to booked</span>
        <span
          className={`tabular transition-colors duration-300 ease-out ${complete ? 'text-accent' : 'text-fg-3'}`}
        >
          {complete ? '7 min' : 'running…'}
        </span>
      </div>
    </div>
  )
}
