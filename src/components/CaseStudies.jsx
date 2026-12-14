import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { agency, caseStudies } from '../data/portfolioData'
import { CaseStudyModal } from './CaseStudyModal'

const CaseCard = ({ study, onOpen }) => (
  <button
    type="button"
    onClick={() => onOpen(study)}
    className="group flex h-full w-full flex-col rounded-xl border border-line bg-ink-850 p-6 text-left transition-colors duration-150 hover:border-line-strong hover:bg-ink-800 lg:p-8"
    aria-label={`Read the case study: ${study.title}`}
  >
    <span className="text-small text-fg-2">
      {study.client} · {study.kind}
    </span>
    <span className="mt-3 block text-h3 text-fg lg:text-h3-lg">{study.title}</span>
    <span className="mt-3 block text-body text-fg-2">{study.result}</span>

    <span className="mt-8 flex items-baseline gap-3">
      <span className="tabular text-stat text-fg">{study.keyStat.value}</span>
      <span className="text-small text-fg-2">{study.keyStat.label}</span>
    </span>

    <span className="mt-auto flex items-center gap-2 pt-8 text-[15px] font-medium text-fg transition-colors duration-150 group-hover:text-accent">
      Read the case study
      <ArrowRight size={16} strokeWidth={1.5} />
    </span>
  </button>
)

export const CaseStudies = () => {
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <section id="case-studies" className="section">
      <div className="container-page">
        <p className="eyebrow">Case studies</p>
        <h2 className="mt-3 text-h2">Four builds, start to finish</h2>
        <p className="mt-4 max-w-measure text-body text-fg-2">
          Work for {agency.name}’s US healthcare clients, via {agency.via}, {agency.since} to now. Every figure comes
          from a client report or audit.
        </p>

        <ul className="mt-8 grid gap-6 sm:mt-12 md:grid-cols-2">
          {caseStudies.map((s) => (
            <li key={s.id}>
              <CaseCard study={s} onOpen={setSelected} />
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>{selected && <CaseStudyModal study={selected} onClose={close} />}</AnimatePresence>
    </section>
  )
}
