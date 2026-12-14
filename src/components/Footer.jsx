import { personalInfo } from '../data/portfolioData'

export const Footer = () => (
  <footer className="container-page flex flex-wrap items-center justify-between gap-4 pb-12 text-small text-fg-2">
    <p>
      © {new Date().getFullYear()} {personalInfo.name}
    </p>
    <a href="#home" className="transition-colors duration-150 hover:text-fg">
      Back to top
    </a>
  </footer>
)
