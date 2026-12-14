import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { Spark } from './Spark'

const ease = [0.22, 1, 0.36, 1]

export const ProjectModal = ({ project, onClose }) => {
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

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease }}
    >
      <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="relative max-h-[90svh] w-full max-w-[720px] overflow-y-auto glass-strong rounded-t-xl sm:rounded-xl"
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 8, opacity: 0 }}
        transition={{ duration: 0.3, ease }}
      >
        <div className="flex items-start justify-between gap-6 border-b border-line p-6 lg:p-8">
          <div>
            <p className="text-small text-fg-2">{project.kind}</p>
            <h2 id="project-title" className="mt-2 text-h2">
              {project.name}
            </h2>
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

        <div className="p-6 lg:p-8">
          <p className="max-w-measure text-body text-fg-2">{project.fullDesc}</p>

          <h3 className="mt-8 text-small font-medium text-fg-2">Built with</h3>
          <p className="mt-3 text-body text-fg-2">{project.tech.join(' · ')}</p>

          {project.live && (
            <Spark variant="live" className="mt-8 inline-flex">
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Visit live site
                <ArrowUpRight size={16} strokeWidth={1.5} className="btn-arrow-diag" />
              </a>
            </Spark>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
