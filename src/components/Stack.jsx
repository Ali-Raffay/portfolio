import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { stackFilters, stackGroups } from '../data/portfolioData'
import { SectionLabel } from './SectionLabel'
import { Reveal } from './Reveal'

const ease = [0.22, 1, 0.36, 1]

// Pick a client and the skills used there light up; the rest dim. Shows where each tool was actually used.
export const Stack = () => {
  const [filter, setFilter] = useState('all')
  const reduce = useReducedMotion()
  const total = stackGroups.reduce((n, g) => n + g.items.length, 0)
  const lit = stackGroups.reduce((n, g) => n + g.items.filter((s) => filter === 'all' || s.used.includes(filter)).length, 0)

  return (
    <section id="stack" className="border-t border-line px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-page">
        <Reveal className="max-w-[40rem]">
          <SectionLabel index="05">Stack</SectionLabel>
          <h2 className="mt-6 text-[32px] font-medium leading-[1.12] tracking-[-0.02em] md:text-[40px]">
            Where each tool was used
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-fg-2">Pick a client to see the skills that went into the work.</p>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center gap-2" role="group" aria-label="Filter skills by client">
          {stackFilters.map((f) => {
            const on = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={`relative h-9 rounded-full border px-4 text-sm transition-colors duration-150 ${
                  on ? 'border-transparent text-ink-950' : 'border-line text-fg-2 hover:border-line-strong hover:text-fg'
                }`}
              >
                {on && (
                  <motion.span
                    layoutId={reduce ? undefined : 'stack-filter'}
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ duration: 0.3, ease }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            )
          })}
          <span className="tabular ml-auto font-mono text-xs text-fg-3" aria-live="polite">
            {lit} of {total} skills
          </span>
        </div>

        <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {stackGroups.map((g) => (
            <div key={g.group} className="bg-ink-850 p-5 sm:p-6">
              <h3 className="font-mono text-xs text-fg-3">{g.group}</h3>
              <ul className="mt-4 space-y-2">
                {g.items.map((s) => {
                  const on = filter === 'all' || s.used.includes(filter)
                  return (
                    <motion.li
                      key={s.name}
                      animate={{ opacity: on ? 1 : 0.28 }}
                      transition={{ duration: reduce ? 0 : 0.25, ease }}
                      className="flex items-center gap-2.5 text-[15px] text-fg"
                    >
                      <span
                        className={`size-1.5 shrink-0 rounded-full transition-colors duration-200 ${
                          on && filter !== 'all' ? 'bg-accent' : 'bg-line-strong'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{s.name}</span>
                      {!on && <span className="sr-only">(not used here)</span>}
                    </motion.li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
