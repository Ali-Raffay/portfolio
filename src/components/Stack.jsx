import { stackGroups } from '../data/portfolioData'

export const Stack = () => (
  <section id="skills" className="section">
    <div className="container-page">
      <p className="eyebrow">Skills</p>
      <h2 className="mt-3 text-h2">Tools I build with</h2>

      <div className="mt-8 grid gap-x-6 gap-y-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
        {stackGroups.map((g) => (
          <div key={g.group}>
            <h3 className="border-b border-line pb-3 text-[15px] font-medium text-fg">{g.group}</h3>
            <ul className="mt-4 space-y-2">
              {g.items.map((s) => (
                <li key={s.name} className="text-[15px] leading-6 text-fg-2">
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
)
