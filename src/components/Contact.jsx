import { personalInfo } from '../data/portfolioData'
import { ContactForm } from './ContactForm'
import { Spark } from './Spark'

const links = [
  { label: 'LinkedIn', href: personalInfo.linkedin, external: true },
  { label: 'GitHub', href: personalInfo.github, external: true },
  { label: personalInfo.phone, href: `tel:${personalInfo.phoneHref}` },
]

export const Contact = () => (
  <section id="contact" className="section">
    <div className="container-page grid-page gap-y-12">
      <div className="col-span-12 lg:col-span-5">
        <p className="eyebrow">Contact</p>
        <h2 className="mt-3 text-h2">Tell me where your leads go cold</h2>
        <p className="mt-4 max-w-measure text-body text-fg-2">
          Send the funnel, the workflow or just the problem. I reply within 24 hours.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {personalInfo.bookingUrl && (
            <Spark variant="book">
              <a href={personalInfo.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Book a 15-minute call
              </a>
            </Spark>
          )}
          <Spark variant="email">
            <a href={`mailto:${personalInfo.email}`} className="btn-secondary">
              {personalInfo.email}
            </a>
          </Spark>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="text-fg-2 underline-offset-4 transition-colors duration-150 hover:text-fg hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div data-form-sky className="relative col-span-12 lg:col-span-7">
        <div className="glass relative z-10 rounded-xl p-6 lg:p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
)
