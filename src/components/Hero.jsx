import { motion, useReducedMotion } from 'framer-motion'
import { proof } from '../data/portfolioData'
import { WorkflowTrace } from './WorkflowTrace'
import { cta, ctaProps } from './cta'
import { Spark } from './Spark'

// The hero splits 6 / 6 (other sections use 5 / 7) so the headline keeps to three lines.
// The page's only motion: one short fade-up when it loads.
const fadeUp = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }

export const Hero = () => {
  const reduce = useReducedMotion()
  const motionProps = reduce ? {} : fadeUp

  return (
    <section id="home" className="pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-16 lg:pt-32">
      <motion.div {...motionProps} className="container-page grid-page items-center gap-y-12">
        <div className="col-span-12 lg:col-span-6">
          <p className="eyebrow">GoHighLevel systems for US healthcare and service businesses</p>
          <h1 className="mt-3 text-h1">I turn “we’ll follow up” into “they already booked”.</h1>
          <p className="mt-4 max-w-[56ch] text-lead text-fg-2">
            I audit what is already running in GoHighLevel, rebuild what is broken, and make sure every lead has an
            owner.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Spark variant="heroPrimary">
              <a href={cta.href} {...ctaProps} className="btn-primary max-sm:h-12">
                {cta.label}
              </a>
            </Spark>
            <Spark variant="heroSecondary">
              <a href="#case-studies" className="btn-secondary max-sm:h-12">
                See case studies
              </a>
            </Spark>
          </div>

          <dl className="mt-10 grid max-w-[480px] grid-cols-3 gap-6 border-t border-line pt-6">
            {proof.map((p) => (
              <div key={p.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-small text-fg-2">{p.label}</dt>
                <dd className="tabular order-1 text-[24px] font-semibold leading-none text-fg">{p.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <WorkflowTrace />
        </div>
      </motion.div>
    </section>
  )
}
