import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { clients } from '../data/portfolioData'

const ease = [0.22, 1, 0.36, 1]

const Block = ({ title, children }) => (
  <div>
    <h3 className="text-small font-medium text-fg-2">{title}</h3>
    {children}
  </div>
)

// Focus trap, Escape to close, scroll lock, focus restored on close.
export const CaseStudyModal = ({ study, onClose }) => {
  const dialogRef = useRef(null)
  const client = clients.find((c) => c.id === study.clientId)
  const audit = study.id === 'abi-audit'

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.querySelector('button')?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll('a[href], button')
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease }}
    >
      <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        className="relative max-h-[92svh] w-full max-w-[880px] overflow-y-auto glass-strong rounded-t-xl sm:rounded-xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-white/10 bg-[#141416]/80 p-6 backdrop-blur-xl lg:p-8">
          <div>
            <p className="text-small text-fg-2">
              {study.client} · {study.kind}
            </p>
            <h2 id="case-title" className="mt-2 text-h2">
              {study.title}
            </h2>
            {client && (
              <p className="mt-3 text-small text-fg-2">
                {client.sector} · {client.status}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 -mt-1 flex size-11 shrink-0 items-center justify-center rounded-lg text-fg-2 transition-colors duration-150 hover:bg-ink-800 hover:text-fg"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="space-y-12 p-6 lg:p-8">
          <div>
            <p className="text-lead text-fg">{study.result}</p>
            {client?.metrics.length > 0 && (
              <dl className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
                {client.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col">
                    <dt className="order-2 mt-2 text-small text-fg-2">{m.label}</dt>
                    <dd className="tabular order-1 text-stat text-fg">
                      {m.value}
                      {m.suffix}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <Block title="The problem">
            <p className="mt-3 max-w-measure text-body text-fg-2">{study.problem}</p>
          </Block>

          <Block title={audit ? 'What the audit found' : 'How the system runs'}>
            <ol className="mt-3">
              {study.flow.map((f, i) => (
                <li key={f.label} className="flex gap-4 border-t border-line py-4">
                  <span className="tabular w-6 shrink-0 font-mono text-small text-fg-2">{i + 1}</span>
                  <span className="text-body text-fg">
                    {f.label} <span className="text-fg-2">· {f.meta}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Block>

          <Block title="What I did">
            <ol className="mt-3">
              {[...study.steps, ...(study.also || [])].map((s, i) => (
                <li key={s} className="flex gap-4 border-t border-line py-4 text-body text-fg-2">
                  <span className="tabular w-6 shrink-0 font-mono text-small leading-[27px] text-fg-2">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </Block>

          <Block title="Built with">
            <p className="mt-3 text-body text-fg-2">{study.stack.join(' · ')}</p>
          </Block>
        </div>
      </div>
    </motion.div>
  )
}
