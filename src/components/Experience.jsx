import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { agency, clients } from '../data/portfolioData'
import { SectionLabel } from './SectionLabel'
import { CountUp } from './CountUp'
import { Reveal } from './Reveal'

const ease = [0.22, 1, 0.36, 1]

// Client switcher for the Solid Ground Agency work. Tabs follow the WAI-ARIA tabs pattern
// (arrow keys, Home/End), and the panel animates between clients.
export const Experience = () => {
  const [activeId, setActiveId] = useState(clients[0].id)
  const reduce = useReducedMotion()
  const tabRefs = useRef([])
  const active = clients.find((c) => c.id === activeId)

  const onKeyDown = (e, i) => {
    const last = clients.length - 1
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActiveId(clients[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="experience" className="border-t border-line px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-page">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <SectionLabel index="02">Experience</SectionLabel>
            <h2 className="mt-6 text-[32px] font-medium leading-[1.12] tracking-[-0.02em] md:text-[40px]">
              CRM systems for US healthcare clients at {agency.name}
            </h2>
          </div>
          <div className="lg:pt-10">
            <p className="text-[17px] leading-[1.65] text-fg-2">{agency.summary}</p>
            <p className="mt-4 font-mono text-xs text-fg-3">
              via {agency.via} · {agency.since}–now · figures from client reports and audits
            </p>
          </div>
        </Reveal>

        <div className="mt-14">
          <div
            role="tablist"
            aria-label="Solid Ground Agency clients"
            className="-mx-6 flex gap-1 overflow-x-auto border-b border-line px-6 md:mx-0 md:px-0"
          >
            {clients.map((c, i) => {
              const selected = c.id === activeId
              return (
                <button
                  key={c.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  type="button"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${c.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(c.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`relative h-12 shrink-0 whitespace-nowrap px-4 text-[15px] transition-colors duration-150 ${
                    selected ? 'text-fg' : 'text-fg-3 hover:text-fg-2'
                  }`}
                >
                  {c.name}
                  {selected && (
                    <motion.span
                      layoutId={reduce ? undefined : 'client-tab'}
                      className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent"
                      transition={{ duration: 0.35, ease }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              id={`panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${active.id}`}
              tabIndex={0}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease }}
              className="grid gap-12 pt-10 focus:outline-none lg:grid-cols-[1fr_1.15fr] lg:gap-16"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-3">
                  <span>{active.sector}</span>
                  <span className="flex items-center gap-1.5 text-fg-2">
                    <span className="size-1.5 rounded-full bg-positive" aria-hidden="true" />
                    {active.status}
                  </span>
                </div>
                <h3 className="mt-4 text-[24px] font-medium leading-[1.25] tracking-[-0.01em] md:text-[28px]">
                  {active.headline}
                </h3>

                {active.metrics.length > 0 && (
                  <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                    {active.metrics.map((m) => (
                      <div key={m.label} className="flex flex-col bg-ink-850 p-5">
                        <dt className="order-2 mt-2 text-[13px] leading-5 text-fg-2">{m.label}</dt>
                        <dd className="order-1 text-[36px] font-medium leading-none tracking-[-0.02em] md:text-[44px]">
                          <CountUp value={m.value} suffix={m.suffix} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tools used">
                  {active.tags.map((t) => (
                    <li key={t} className="rounded-md border border-line bg-ink-850 px-2.5 py-1 font-mono text-xs text-fg-2">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm text-fg-3">What I built and fixed</h4>
                <ul className="mt-2">
                  {active.work.map((w, i) => (
                    <motion.li
                      key={w}
                      initial={reduce ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, ease, delay: reduce ? 0 : 0.06 + i * 0.04 }}
                      className="flex gap-3 border-t border-line py-4 text-[15px] leading-[1.6] text-fg-2"
                    >
                      <Check size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                      <span>{w}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
