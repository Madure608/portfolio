import SectionHeading from './SectionHeading'
import SkillBar from './SkillBar'
import { Icon } from './Icons'
import { skills } from '../data/portfolioData'

const Skills = () => (
  <section id="skills" className="section">
    <SectionHeading title="Skills" subtitle="Capabilities" />
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {skills.map((group) => (
        <div
          key={group.title}
          className="rounded-2xl border border-[color:var(--panel-border)] bg-[color:var(--panel-soft)] p-6"
        >
          <div className="mb-6 flex items-center gap-3">
            <Icon name={group.icon} className="h-10 w-10 text-[color:var(--accent)]" />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                Category
              </p>
              <h3 className="text-lg font-semibold text-[color:var(--ink)]">
                {group.title}
              </h3>
            </div>
          </div>
          <div className="space-y-5">
            {group.items.map((item) => (
              <SkillBar key={item.name} label={item.name} level={item.level} />
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default Skills
