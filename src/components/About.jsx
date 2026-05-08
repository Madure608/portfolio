import SectionHeading from './SectionHeading'

const About = () => (
  <section id="about" className="section">
    <SectionHeading title="About Me" subtitle="Why Networking" />
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-4 text-sm text-[color:var(--muted)] md:text-base">
        <p>
          I am passionate about designing secure networks that stay reliable under
          pressure. My learning focuses on routing, switching, and network
          security while I build practical skills through labs and simulations.
        </p>
        <p>
          I enjoy troubleshooting, documenting network flows, and translating
          complex technical concepts into clean and organized solutions.
        </p>
      </div>
      <div className="grid gap-4">
        <div className="rounded-2xl border border-[color:var(--panel-border)] bg-[color:var(--panel-soft)] p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
            Interest Areas
          </p>
          <p className="mt-2 text-lg font-semibold text-[color:var(--ink)]">
            Network Security, System Administration, Cloud Networking
          </p>
        </div>
        <div className="rounded-2xl border border-[color:var(--panel-border)] bg-[color:var(--panel-soft)] p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
            Current Focus
          </p>
          <p className="mt-2 text-sm text-[color:var(--muted)]">
            Strengthening fundamentals, practicing configurations, and learning
            best practices for resilient networks.
          </p>
        </div>
      </div>
    </div>
  </section>
)

export default About
