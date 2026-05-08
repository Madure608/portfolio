const SkillBar = ({ label, level }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between text-sm text-[color:var(--ink)]">
      <span>{label}</span>
      <span className="text-[color:var(--muted)]">{level}%</span>
    </div>
    <div className="skill-track">
      <div className="skill-fill" style={{ '--value': `${level}%` }} />
    </div>
  </div>
)

export default SkillBar
