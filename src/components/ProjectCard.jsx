const ProjectCard = ({ title, description, highlights, stack }) => (
  <article className="group flex h-full flex-col gap-4 rounded-2xl border border-[color:var(--panel-border)] bg-[color:var(--panel-soft)] p-6 shadow-[0_10px_40px_rgba(3,7,18,0.45)] transition duration-300 hover:-translate-y-1 hover:border-[color:var(--accent)]">
    <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-[color:var(--accent)]">
      {highlights.map((item) => (
        <span
          key={item}
          className="rounded-full border border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] px-3 py-1"
        >
          {item}
        </span>
      ))}
    </div>
    <h3 className="text-xl font-semibold text-[color:var(--ink)]">{title}</h3>
    <p className="text-sm text-[color:var(--muted)]">{description}</p>
    <div className="mt-auto flex flex-wrap gap-2 text-xs text-[color:var(--muted)]">
      {stack.map((item) => (
        <span key={item} className="rounded-full bg-[color:var(--chip)] px-3 py-1">
          {item}
        </span>
      ))}
    </div>
  </article>
)

export default ProjectCard
