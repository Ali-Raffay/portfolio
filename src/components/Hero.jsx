import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { personalInfo, skills } from '../data/portfolioData'
import { WorkflowTrace } from './WorkflowTrace'

const ease = [0.22, 1, 0.36, 1]

// Fixed positions so the embers look the same on every load.
const EMBERS = [
  [4, 22, 2, 0.7], [9, 61, 1.5, 0.5], [14, 38, 2, 0.8], [19, 78, 1.5, 0.4], [23, 12, 1, 0.5],
  [28, 52, 2, 0.6], [33, 86, 1.5, 0.5], [38, 30, 1, 0.4], [44, 70, 2, 0.6], [49, 8, 1.5, 0.5],
  [55, 64, 1, 0.5], [60, 26, 2, 0.7], [65, 90, 1.5, 0.4], [70, 44, 2, 0.6], [75, 15, 1, 0.5],
  [80, 72, 2, 0.7], [85, 34, 1.5, 0.5], [90, 58, 2, 0.6], [95, 18, 1.5, 0.5], [97, 80, 1, 0.4],
  [12, 92, 1, 0.4], [52, 40, 1, 0.4], [68, 6, 1.5, 0.5], [36, 4, 1, 0.4],
]

const TOOLS = skills.flatMap((g) => g.items)

export const Hero = () => {
  const reduce = useReducedMotion()
  const rise = (i) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, ease, delay: 0.05 + i * 0.06 },
        }

  return (
    <section id="home" className="relative overflow-hidden bg-ink-950 pt-28 md:pt-32">
      {/* Embers */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {EMBERS.map(([x, y, s, o], i) => (
          <span
            key={i}
            className="absolute rounded-full bg-accent"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: s * 2,
              height: s * 2,
              '--o': o,
              opacity: o,
              boxShadow: '0 0 6px rgba(255,138,31,0.8)',
              animation: `ember ${5 + (i % 5)}s ease-in-out ${(i % 7) * 0.6}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-page px-6 text-center md:px-8">
        <motion.p
          {...rise(0)}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-850 px-4 py-1.5 text-[13px] text-fg-2 shadow-[inset_0_-1px_0_rgba(255,138,31,0.55)]"
        >
          <span className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_#ff8a1f]" aria-hidden="true" />
          Open to freelance and full-time work
        </motion.p>

        <div className="relative mt-7">
          {/* Eclipse: rim rises behind the middle of the headline */}
          <div
            className="eclipse pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[900px] -translate-x-1/2 rounded-full bg-ink-950 md:w-[1240px]"
            aria-hidden="true"
          />
          <motion.h1
            {...rise(1)}
            className="relative z-10 mx-auto max-w-[19ch] text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[56px] lg:text-[68px]"
          >
            I turn “we’ll follow up” into “they already booked”
          </motion.h1>
        </div>

        <motion.p {...rise(2)} className="relative z-10 mx-auto mt-6 max-w-[36rem] text-[17px] leading-[1.6] text-fg-2">
          {personalInfo.role} for US healthcare and service businesses. I audit what is already running in
          GoHighLevel, rebuild what is broken, and make sure every lead has an owner.
        </motion.p>

        <motion.div {...rise(3)} className="relative z-10 mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="#case-studies" className="btn-primary">
            See the work
            <ArrowRight size={16} strokeWidth={1.5} />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="btn-secondary">
            Email me
          </a>
        </motion.div>

        <motion.div
          {...rise(4)}
          className="relative z-10 mx-auto mt-10 max-w-[620px] overflow-hidden rounded-full border border-line bg-ink-900/80 py-2.5"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)',
          }}
        >
          <ul
            className="flex w-max gap-8 whitespace-nowrap text-sm font-medium text-fg-2"
            style={{ animation: reduce ? 'none' : 'marquee 28s linear infinite' }}
          >
            {[...TOOLS, ...TOOLS].map((t, i) => (
              <li key={i} className="flex items-center gap-8" aria-hidden={i >= TOOLS.length}>
                {t}
                <span className="size-1 rounded-full bg-fg-3" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* The example workflow, sitting on the dark disc */}
      <div className="relative px-6 pb-24 pt-16 md:pb-28 md:pt-20">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-gradient-to-b from-transparent to-ink-950"
          aria-hidden="true"
        />
        <motion.div
          className="relative z-10 mx-auto max-w-[540px]"
          {...(reduce
            ? {}
            : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease, delay: 0.35 } })}
        >
          <WorkflowTrace />
        </motion.div>
      </div>
    </section>
  )
}
