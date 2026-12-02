import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { FlowTrace } from './FlowTrace'

const ease = [0.22, 1, 0.36, 1]

// Same dialog behaviour as ProjectModal: focus trap, Escape to close, scroll lock, focus restored on close.
export const CaseStudyModal = ({ study, onClose }) => {
  const dialogRef = useRef(null)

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

  const warn = study.id === 'abi-audit'

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease }}
    >
      <div className="absolute inset-0 bg-ink-950/80" onClick={onClose} aria-hidden="true" />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        className="relative max-h-[92svh] w-full max-w-[920px] overflow-y-auto rounded-t-2xl border border-line bg-ink-850 sm:rounded-2xl"
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 8, opacity: 0 }}
        transition={{ duration: 0.3, ease }}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-line bg-ink-850/95 p-6 backdrop-blur sm:p-8">
          <div>
            <p className="font-mono text-xs text-fg-3">
              {study.client} · {study.kind}
            </p>
            <h2 id="case-title" className="mt-2 text-[26px] font-medium leading-[1.15] tracking-[-0.01em] sm:text-[30px]">
              {study.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 -mt-1 flex size-10 shrink-0 items-center justify-center rounded-[10px] text-fg-2 transition-colors duration-150 hover:bg-ink-800 hover:text-fg"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="space-y-10 p-6 sm:p-8">
          <div className="rounded-xl border border-accent/25 bg-accent/[0.06] p-5">
            <p className="font-mono text-xs text-accent">Result</p>
            <p className="mt-2 text-[17px] leading-[1.55] text-fg">{study.result}</p>
          </div>

          <div>
            <h3 className="text-sm text-fg-3">The problem</h3>
            <p className="mt-3 text-[16px] leading-[1.7] text-fg-2">{study.problem}</p>
          </div>

          <div>
            <h3 className="text-sm text-fg-3">{warn ? 'What the audit found' : 'How the system runs'}</h3>
            <div className="mt-5 rounded-xl border border-line bg-ink-900 p-5">
              <FlowTrace steps={study.flow} label={`${study.title}: ${warn ? 'findings' : 'flow'}`} tone={warn ? 'warn' : 'accent'} loop />
            </div>
          </div>

          <div>
            <h3 className="text-sm text-fg-3">What I did</h3>
            <ol className="mt-3">
              {study.steps.map((s, i) => (
                <li key={s} className="flex gap-4 border-t border-line py-4 text-[15px] leading-[1.6] text-fg-2">
                  <span className="tabular w-6 shrink-0 font-mono text-xs leading-6 text-fg-3">{String(i + 1).padStart(2, '0')}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="text-sm text-fg-3">Built with</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {study.stack.map((t) => (
                <li key={t} className="rounded-md border border-line bg-ink-900 px-2.5 py-1 font-mono text-xs text-fg-2">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
