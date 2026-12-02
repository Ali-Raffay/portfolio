// The media side of a project: a full-page screenshot that scrolls through the funnel on hover,
// or, for systems with no public page, the automation layers drawn as a flow.

export const ScreenshotFrame = ({ project }) => (
  <div className="group overflow-hidden rounded-2xl border border-line bg-ink-850">
    <div className="flex h-10 items-center gap-2 border-b border-line px-4 font-mono text-xs text-fg-3">
      <span className="size-1.5 rounded-full bg-positive" aria-hidden="true" />
      {project.domain}
    </div>
    <div className="relative aspect-[16/11] overflow-hidden bg-ink-800 [container-type:size]">
      <img
        src={project.image}
        alt={`Full page of the ${project.name} funnel`}
        loading="lazy"
        decoding="async"
        className="absolute inset-x-0 top-0 w-full transition-transform duration-[6000ms] ease-in-out group-hover:[transform:translateY(calc(-100%+100cqh))] motion-reduce:transition-none"
      />
    </div>
  </div>
)

export const FlowPanel = ({ project }) => (
  <div className="rounded-2xl border border-line bg-ink-850 p-5 sm:p-6">
    <div className="flex items-center justify-between font-mono text-xs text-fg-3">
      <span>Automation layers</span>
      <span className="tabular">{project.flow.length} steps</span>
    </div>
    <ol className="mt-5 grid gap-3 sm:grid-cols-2">
      {project.flow.map((step, i) => (
        <li key={step.label} className="relative flex items-center gap-3 rounded-xl border border-line bg-ink-900 p-3">
          <span className="tabular flex size-8 shrink-0 items-center justify-center rounded-lg bg-ink-800 font-mono text-xs text-fg-2">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm text-fg">{step.label}</p>
            <p className="truncate font-mono text-xs text-fg-3">{step.tool}</p>
          </div>
          {i === project.flow.length - 1 && (
            <span className="ml-auto size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  </div>
)
