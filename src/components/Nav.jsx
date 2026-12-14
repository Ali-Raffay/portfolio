import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { cta, ctaProps } from './cta'
import { Spark } from './Spark'

const links = [
  { label: 'Work', href: '#case-studies' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? 'border-white/10 bg-ink-950/55 backdrop-blur-xl backdrop-saturate-150' : 'border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between">
        <a href="#home" className="text-[17px] font-semibold">
          {personalInfo.name}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] text-fg-2 transition-colors duration-150 hover:text-fg">
              {l.label}
            </a>
          ))}
          <Spark variant="nav">
            <a href={cta.href} {...ctaProps} className="btn-secondary h-10 px-4">
              {cta.label}
            </a>
          </Spark>
        </div>

        <button
          type="button"
          className="-mr-2 flex size-11 items-center justify-center rounded-lg text-fg-2 hover:text-fg md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="container-page border-t border-line pb-6 pt-2 md:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center border-b border-line text-[17px] text-fg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Spark variant="navMobile" className="mt-6 flex w-full">
            <a href={cta.href} {...ctaProps} onClick={() => setOpen(false)} className="btn-primary h-12 w-full">
              {cta.label}
            </a>
          </Spark>
        </div>
      )}
    </header>
  )
}
