import { education, experience, personalInfo, skills } from '../data/portfolioData'
import { SectionLabel } from './SectionLabel'

const Entry = ({ item }) => (
  <li className="grid gap-2 border-t border-line py-6 sm:grid-cols-[112px_1fr] sm:gap-6">
    <span className="tabular font-mono text-xs leading-6 text-fg-3">{item.years}</span>
    <div>
      <h4 className="text-base font-medium text-fg">{item.title}</h4>
      <p className="mt-0.5 text-sm text-fg-2">{item.org}</p>
      <p className="mt-3 text-[15px] leading-[1.65] text-fg-2">{item.description}</p>
    </div>
  </li>
)

const facts = [
  { label: 'Based in', value: personalInfo.location },
  { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { label: 'Availability', value: 'Freelance and full-time' },
]

export const About = () => (
  <section id="about" className="border-t border-line px-6 py-24 md:px-8 md:py-32">
    <div className="mx-auto grid max-w-page gap-16 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionLabel index="01">About</SectionLabel>
        <h2 className="mt-6 text-[32px] font-medium leading-[1.12] tracking-[-0.02em] md:text-[40px]">
          Automations stay consistent even when people don’t
        </h2>
        <p className="mt-6 text-[17px] leading-[1.65] text-fg-2">
          I build the systems behind the follow-up: triggers, tags, pipeline movement and lifecycle messages that run
          the same way at 2 a.m. as they do at 2 p.m. Clients see response times drop by 70% and show-up rates rise by
          18–25%, through segmentation, well-timed workflows and clean pipeline logic.
        </p>

        <dl className="mt-10 border-b border-line">
          {facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-6 border-t border-line py-3">
              <dt className="text-sm text-fg-3">{f.label}</dt>
              <dd className="text-right text-sm text-fg">
                {f.href ? (
                  <a href={f.href} className="transition-colors duration-150 hover:text-accent">
                    {f.value}
                  </a>
                ) : (
                  f.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="space-y-16">
        <div>
          <h3 className="mb-2 text-sm text-fg-3">Experience</h3>
          <ul>
            {experience.map((e) => (
              <Entry key={e.org} item={e} />
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-sm text-fg-3">Tools and skills</h3>
          <div className="grid gap-8 border-t border-line pt-6 sm:grid-cols-3">
            {skills.map((group) => (
              <div key={group.category}>
                <p className="text-sm font-medium text-fg">{group.category}</p>
                <ul className="mt-3 space-y-2">
                  {group.items.map((s) => (
                    <li key={s} className="text-[15px] text-fg-2">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm text-fg-3">Education</h3>
          <ul>
            {education.map((e) => (
              <Entry key={e.org} item={e} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
)
