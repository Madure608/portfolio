import SectionHeading from './SectionHeading'
import { certifications } from '../data/portfolioData'

const Certifications = () => (
  <section id="certifications" className="section">
    <SectionHeading title="Certifications" subtitle="Planned" />
    <div className="grid gap-4 md:grid-cols-3">
      {certifications.map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-dashed border-[color:var(--panel-border)] bg-[color:var(--panel-soft)] p-5 text-sm text-[color:var(--muted)]"
        >
          {item}
        </div>
      ))}
    </div>
  </section>
)

export default Certifications
