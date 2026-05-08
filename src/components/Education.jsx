import SectionHeading from './SectionHeading'
import { education } from '../data/portfolioData'

const Education = () => (
  <section id="education" className="section">
    <SectionHeading title="Education" subtitle="Academic" />
    <div className="rounded-2xl border border-[color:var(--panel-border)] bg-[color:var(--panel-soft)] p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
        {education.status}
      </p>
      <h3 className="mt-3 text-xl font-semibold text-[color:var(--ink)]">
        {education.school}
      </h3>
      <p className="mt-2 text-sm text-[color:var(--muted)]">
        {education.program}
      </p>
      <p className="mt-1 text-sm text-[color:var(--accent)]">
        {education.focus}
      </p>
    </div>
  </section>
)

export default Education
