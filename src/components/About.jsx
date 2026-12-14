import { education, experience, personalInfo } from '../data/portfolioData'

const Row = ({ years, title, org, summary }) => (
  <li className="grid gap-1 border-t border-line py-4 sm:grid-cols-[112px_1fr] sm:gap-6">
    <span className="tabular text-small text-fg-2">{years}</span>
    <div>
      <p className="text-body text-fg">{title}</p>
      <p className="text-small text-fg-2">{org}</p>
      {summary && <p className="mt-2 text-small text-fg-2">{summary}</p>}
    </div>
  </li>
)

const facts = [
  { label: 'Based in', value: personalInfo.location },
  { label: 'Availability', value: personalInfo.availability },
]

export const About = () => (
  <section id="about" className="section">
    <div className="container-page grid-page gap-y-12">
      <div className="col-span-12 lg:col-span-5">
        <p className="eyebrow">About</p>
        <h2 className="mt-3 text-h2">Automations stay consistent even when people don’t</h2>
        <p className="mt-4 max-w-measure text-body text-fg-2">
          I’m {personalInfo.name}, a {personalInfo.role.toLowerCase()} working in {personalInfo.focus}. I build the
          systems behind the follow-up: triggers, tags, pipeline movement and lifecycle messages that run the same at 2
          a.m. as at 2 p.m. Clients see show-up rates rise by 18–25% through segmentation and clean pipeline logic.
        </p>
        <dl className="mt-8 border-b border-line">
          {facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-6 border-t border-line py-4">
              <dt className="text-small text-fg-2">{f.label}</dt>
              <dd className="text-right text-[15px] text-fg">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="col-span-12 space-y-12 lg:col-span-7">
        <div>
          <h3 className="text-small font-medium text-fg-2">Experience</h3>
          <ul className="mt-3 border-b border-line">
            {experience.map((e) => (
              <Row key={e.org} years={e.years} title={e.title} org={e.org} summary={e.summary} />
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-small font-medium text-fg-2">Education</h3>
          <ul className="mt-3 border-b border-line">
            {education.map((e) => (
              <Row key={e.org} years={e.years} title={e.title} org={e.org} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
)
