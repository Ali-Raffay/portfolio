import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Case studies', href: '#case-studies' },
  { label: 'Work', href: '#work' },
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
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200 ease-out ${
        scrolled || open ? 'border-line bg-ink-950/80 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-page items-center justify-between px-6 md:px-8">
        <a href="#home" className="flex items-center gap-2 text-[17px] font-medium">
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          {personalInfo.name}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-fg-2 transition-colors duration-150 hover:text-fg">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn-light h-9 px-4 text-sm">
            Start a project
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 flex size-10 items-center justify-center rounded-[10px] text-fg-2 hover:text-fg md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line px-6 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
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
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-6 w-full">
            Start a project
          </a>
        </div>
      )}
    </header>
  )
}
