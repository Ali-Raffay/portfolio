// Signature detail: a trigger node on a connector, the way a workflow step starts.
export const SectionLabel = ({ index, children }) => (
  <div className="flex items-center gap-3 font-mono text-xs text-fg-3">
    <span className="tabular">{index}</span>
    <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
    <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
    <span className="text-fg-2">{children}</span>
  </div>
)
