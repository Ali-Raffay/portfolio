import { personalInfo } from '../data/portfolioData'

export const Footer = () => (
  <footer className="overflow-hidden border-t border-line px-6 pt-16 md:px-8">
    <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 text-sm text-fg-3">
      <p>
        © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.role}
      </p>
      <a href="#home" className="transition-colors duration-150 hover:text-fg">
        Back to top
      </a>
    </div>
    <p
      aria-hidden="true"
      className="mx-auto mt-10 max-w-page select-none text-[26vw] font-medium leading-[0.78] tracking-[-0.05em] text-ink-800 lg:text-[300px]"
    >
      {personalInfo.name}
    </p>
  </footer>
)
