import SectionHeading from './SectionHeading'
import { labs } from '../data/portfolioData'

const Labs = () => (
  <section id="labs" className="section">
    <SectionHeading title="Lab & Practical Work" subtitle="Hands-On" />
    <div className="grid gap-6 md:grid-cols-2">
      {labs.map((lab) => (
        <article
          key={lab.title}
          className="rounded-2xl border border-[color:var(--panel-border)] bg-[color:var(--panel-soft)] p-6"
        >
          <h3 className="text-lg font-semibold text-[color:var(--ink)]">
            {lab.title}
          </h3>
          <p className="mt-3 text-sm text-[color:var(--muted)]">
            {lab.details}
          </p>
        </article>
      ))}
    </div>
  </section>
)

export default Labs
