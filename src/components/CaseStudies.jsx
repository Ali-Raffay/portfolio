import { useCallback, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { caseStudies } from '../data/portfolioData'
import { SectionLabel } from './SectionLabel'
import { CaseStudyModal } from './CaseStudyModal'
import { Reveal } from './Reveal'

// Cards follow the pointer with a soft spotlight; the whole card opens the full case study.
const CaseCard = ({ study, index, onOpen }) => {
  const reduce = useReducedMotion()
  const onMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <Reveal delay={index * 0.05} className="h-full">
      <motion.button
        type="button"
        onClick={() => onOpen(study)}
        onMouseMove={onMove}
        whileHover={reduce ? undefined : { y: -3 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-850 p-6 text-left transition-colors duration-200 hover:border-line-strong sm:p-8"
        aria-label={`Open case study: ${study.title}`}
      >
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: 'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,138,31,0.08), transparent 70%)' }}
          aria-hidden="true"
        />
        <span className="relative flex items-center gap-3 font-mono text-xs text-fg-3">
          <span className="tabular">{String(index + 1).padStart(2, '0')}</span>
          <span>{study.client}</span>
          <span className="text-fg-3">·</span>
          <span>{study.kind}</span>
        </span>
        <span className="relative mt-5 block text-[22px] font-medium leading-[1.25] tracking-[-0.01em] text-fg md:text-[24px]">
          {study.title}
        </span>
        <span className="relative mt-4 block text-[15px] leading-[1.6] text-fg-2">{study.result}</span>

        <span className="relative mt-8 flex gap-1.5" aria-hidden="true">
          {study.flow.map((f, i) => (
            <span
              key={f.label}
              className="h-1 flex-1 origin-left rounded-full bg-line-strong transition-colors duration-300 group-hover:bg-accent"
              style={{ transitionDelay: `${i * 60}ms` }}
            />
          ))}
        </span>

        <span className="relative mt-auto flex items-center gap-2 pt-8 text-sm text-fg">
          Read the case study
          <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
        </span>
      </motion.button>
    </Reveal>
  )
}

export const CaseStudies = () => {
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <section id="case-studies" className="border-t border-line px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-page">
        <Reveal className="max-w-[40rem]">
          <SectionLabel index="03">Case studies</SectionLabel>
          <h2 className="mt-6 text-[32px] font-medium leading-[1.12] tracking-[-0.02em] md:text-[40px]">
            Four builds, start to finish
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-fg-2">
            The problem, what I changed and what it left behind. Open one to watch the system run step by step.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {caseStudies.map((s, i) => (
            <CaseCard key={s.id} study={s} index={i} onOpen={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>{selected && <CaseStudyModal study={selected} onClose={close} />}</AnimatePresence>
    </section>
  )
}
