const SectionHeading = ({ title, subtitle }) => (
  <div className="mb-10 space-y-3 text-left">
    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--muted)]">
      {subtitle}
    </p>
    <h2 className="text-3xl font-semibold text-[color:var(--ink)] md:text-4xl">
      {title}
    </h2>
  </div>
)

export default SectionHeading
