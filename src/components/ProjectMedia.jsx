// A funnel screenshot in a plain browser frame. Shows the top of the page; no hover effects.
export const ScreenshotFrame = ({ project }) => (
  <div className="overflow-hidden rounded-xl border border-line bg-ink-850">
    <div className="flex h-10 items-center border-b border-line px-4 text-small text-fg-2">{project.domain}</div>
    <div className="aspect-[16/10] overflow-hidden bg-ink-800">
      <img
        src={project.image}
        alt={`Top of the ${project.name} funnel`}
        loading="lazy"
        decoding="async"
        className="w-full object-cover object-top"
      />
    </div>
  </div>
)
