import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './BrandIcons'
import { personalInfo } from '../data/portfolioData'
import { SectionLabel } from './SectionLabel'
import { ContactForm } from './ContactForm'

const channels = [
  { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phoneHref}` },
  { icon: Linkedin, label: 'LinkedIn', value: 'ali-raffay', href: personalInfo.linkedin, external: true },
  { icon: Github, label: 'GitHub', value: 'Ali-Raffay', href: personalInfo.github, external: true },
]

export const Contact = () => (
  <section id="contact" className="border-t border-line px-6 py-24 md:px-8 md:py-32">
    <div className="mx-auto grid max-w-page gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
      <div>
        <SectionLabel index="06">Contact</SectionLabel>
        <h2 className="mt-6 text-[36px] font-medium leading-[1.08] tracking-[-0.02em] md:text-[52px] md:tracking-[-0.03em]">
          Tell me where your leads go cold
        </h2>
        <p className="mt-6 max-w-[30rem] text-[17px] leading-[1.65] text-fg-2">
          Send the funnel, the workflow or just the problem. I reply within 24 hours.
        </p>

        <ul className="mt-12 border-b border-line">
          {channels.map(({ icon: Icon, label, value, href, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-14 items-center gap-3 border-t border-line text-[15px] transition-colors duration-150"
              >
                <Icon size={16} strokeWidth={1.5} className="w-4 shrink-0 text-fg-3" />
                <span className="w-24 text-fg-3">{label}</span>
                <span className="min-w-0 flex-1 truncate text-fg transition-colors duration-150 group-hover:text-accent">
                  {value}
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="shrink-0 text-fg-3 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-line bg-ink-850 p-6 sm:p-8">
        <ContactForm />
      </div>
    </div>
  </section>
)
