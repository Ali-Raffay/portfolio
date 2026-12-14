import { CalendarCheck, FileInput, GitBranch, MessageSquare, Tag, Timer } from 'lucide-react'

// One example lead, start to finish. Static: every step is shown done.
const STEPS = [
  { icon: FileInput, kind: 'Trigger', title: 'Form submitted', meta: 'Dana Whitfield · Roof inspection', time: '09:14' },
  { icon: Tag, kind: 'Action', title: 'Tag new-lead, move to Contacted', meta: 'Pipeline · Residential', time: '09:14' },
  { icon: Timer, kind: 'Wait', title: 'Wait 2 minutes', meta: 'Business hours only', time: '09:16' },
  { icon: MessageSquare, kind: 'SMS', title: '“Hi Dana, got your request. Does tomorrow morning work?”', meta: 'Delivered', time: '09:16' },
  { icon: GitBranch, kind: 'If / else', title: 'Reply received', meta: '“Yes, 10:30 is good”', time: '09:21' },
  { icon: CalendarCheck, kind: 'Booked', title: 'Thu 10:30 · Roof inspection', meta: 'Reminders at 24 h and 1 h', time: '09:21' },
]

export const WorkflowTrace = () => (
  <figure
    className="overflow-hidden rounded-xl border border-line bg-ink-850"
    aria-label="Example workflow: a form submission is tagged, texted after two minutes, replies, and is booked for Thursday 10:30, seven minutes after the lead came in"
  >
    <figcaption className="flex h-12 items-center justify-between border-b border-line px-5 text-small">
      <span className="font-medium text-fg">New lead → Booked</span>
      <span className="text-fg-2">Example workflow</span>
    </figcaption>

    <ol className="px-5 py-4" aria-hidden="true">
      {STEPS.map((s, i) => {
        const last = i === STEPS.length - 1
        const Icon = s.icon
        return (
          <li key={s.kind} className="relative flex gap-4 pb-3 last:pb-0">
            {!last && <span className="absolute bottom-0 left-4 top-9 w-px bg-line-strong" />}
            <span
              className={`relative flex size-8 shrink-0 items-center justify-center rounded-lg border ${
                last ? 'border-accent bg-accent text-ink-950' : 'border-line-strong bg-ink-800 text-fg-2'
              }`}
            >
              <Icon size={16} strokeWidth={1.5} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-4 font-mono text-xs text-fg-2">
                <span>{s.kind}</span>
                <span className="tabular">{s.time}</span>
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
      <span className="text-fg-2">Lead to booked</span>
      <span className="tabular font-mono font-medium text-accent">7 min</span>
    </div>
  </figure>
)
