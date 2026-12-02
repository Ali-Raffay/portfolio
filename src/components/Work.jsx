import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, stats } from '../data/portfolioData'
import { SectionLabel } from './SectionLabel'
import { FlowPanel, ScreenshotFrame } from './ProjectMedia'
import { ProjectModal } from './ProjectModal'

const ProjectRow = ({ project, index, onOpen }) => (
  <article className="grid items-center gap-8 border-t border-line py-12 md:py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
    <div>{project.image ? <ScreenshotFrame project={project} /> : <FlowPanel project={project} />}</div>

    <div>
      <div className="flex items-center gap-3 font-mono text-xs text-fg-3">
        <span className="tabular">{String(index + 1).padStart(2, '0')}</span>
        <span>{project.kind}</span>
      </div>
      <h3 className="mt-4 text-[28px] font-medium leading-[1.15] tracking-[-0.01em] md:text-[32px]">{project.name}</h3>
      <p className="mt-4 text-[16px] leading-[1.65] text-fg-2">{project.shortDesc}</p>
      <p className="mt-5 font-mono text-xs leading-5 text-fg-3">{project.tech.join(' · ')}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => onOpen(project)} className="btn-secondary">
          Read the build
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn h-11 px-3 text-fg-2 hover:text-fg"
          >
            Live site
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
        )}
      </div>
    </div>
  </article>
)

export const Work = () => {
  const [selected, setSelected] = useState(null)

  return (
    <section id="work" className="border-t border-line px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-page">
        <div className="max-w-[40rem]">
          <SectionLabel index="04">Earlier work</SectionLabel>
          <h2 className="mt-6 text-[32px] font-medium leading-[1.12] tracking-[-0.02em] md:text-[40px]">
            Funnels and automation systems from earlier roles
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-fg-2">
            Hover a funnel to scroll the full page. Open any project for how it was built.
          </p>
        </div>

        <div className="mt-12">
          {projects.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} onOpen={setSelected} />
          ))}
        </div>

        <div className="border-t border-line pt-12">
          <h3 className="text-sm text-fg-3">Results across earlier client accounts</h3>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 mt-2 text-sm text-fg-2">{s.label}</dt>
                <dd className="tabular order-1 text-[40px] font-medium leading-none tracking-[-0.02em] md:text-[48px]">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
