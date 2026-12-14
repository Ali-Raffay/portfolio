import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { ScreenshotFrame } from './ProjectMedia'
import { Spark } from './Spark'
import { ProjectModal } from './ProjectModal'

const FunnelRow = ({ project, onOpen }) => (
  <article className="grid-page items-center gap-y-6">
    <div className="col-span-12 lg:col-span-7">
      <ScreenshotFrame project={project} />
    </div>
    <div className="col-span-12 lg:col-span-5">
      <p className="text-small text-fg-2">{project.kind}</p>
      <h3 className="mt-3 text-h3 lg:text-h3-lg">{project.name}</h3>
      <p className="mt-3 text-body text-fg-2">{project.shortDesc}</p>
      <p className="mt-4 text-small text-fg-2">{project.tech.join(' · ')}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Spark variant="build">
          <button type="button" onClick={() => onOpen(project)} className="btn-secondary">
            Read the build
            <ArrowRight size={16} strokeWidth={1.5} className="btn-arrow" />
          </button>
        </Spark>
        <Spark variant="live">
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn px-3 text-fg-2 hover:text-fg">
            Live site
            <ArrowUpRight size={16} strokeWidth={1.5} className="btn-arrow-diag" />
          </a>
        </Spark>
      </div>
    </div>
  </article>
)

const SystemRow = ({ project, onOpen }) => (
  <li className="grid-page gap-y-6 border-t border-line py-8">
    <div className="col-span-12 lg:col-span-5">
      <h3 className="text-h3 lg:text-h3-lg">{project.name}</h3>
      <p className="mt-3 text-body text-fg-2">{project.shortDesc}</p>
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="group mt-4 inline-flex items-center gap-2 text-[15px] font-medium text-fg transition-colors duration-150 hover:text-accent"
      >
        Read the build
        <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
      </button>
    </div>
    <ol className="col-span-12 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:col-span-7 lg:pt-1">
      {project.flow.map((step, i) => (
        <li key={step.label} className="flex gap-3 text-body">
          <span className="tabular w-5 shrink-0 font-mono text-small leading-[27px] text-fg-2">{i + 1}</span>
          <span>
            {step.label} <span className="text-fg-2">· {step.tool}</span>
          </span>
        </li>
      ))}
    </ol>
  </li>
)

export const Work = () => {
  const [selected, setSelected] = useState(null)
  const funnels = projects.filter((p) => p.image)
  const systems = projects.filter((p) => p.flow)

  return (
    <section id="work" className="section">
      <div className="container-page">
        <p className="eyebrow">Earlier work</p>
        <h2 className="mt-3 text-h2">Funnels and automation systems from earlier roles</h2>

        <div className="mt-8 space-y-16 sm:mt-12">
          {funnels.map((p) => (
            <FunnelRow key={p.id} project={p} onOpen={setSelected} />
          ))}
        </div>

        <ul className="mt-16 border-b border-line">
          {systems.map((p) => (
            <SystemRow key={p.id} project={p} onOpen={setSelected} />
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
