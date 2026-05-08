import { IconNetwork, IconShield, IconServer } from './Icons'

const Hero = ({ profile }) => (
  <section id="home" className="section">
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--accent)]">
            {profile.headline}
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-[color:var(--ink)] md:text-6xl">
            {profile.name}
          </h1>
          <p className="text-lg text-[color:var(--muted)]">{profile.role}</p>
        </div>
        <p className="max-w-2xl text-base text-[color:var(--muted)] md:text-lg">
          {profile.intro}
        </p>
        <div className="inline-flex items-center gap-3 rounded-full border border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] px-5 py-2 text-sm text-[color:var(--accent)]">
          <span className="typing">{profile.typingLine}</span>
        </div>
        <div className="flex flex-wrap gap-4">
          <a
            href="/Ashen_S_Maduranga_CV.pdf"
            className="rounded-full bg-[color:var(--accent-strong)] px-6 py-3 text-sm font-semibold text-slate-900 transition hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]"
            download
          >
            Download CV
          </a>
          <a
            href="#contact"
            className="rounded-full border border-[color:var(--panel-border)] px-6 py-3 text-sm font-semibold text-[color:var(--ink)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
          >
            Contact Me
          </a>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-[color:var(--muted)]">
          <span>Specialization: Network Engineering</span>
          <span>Focus: Network Security & System Administration</span>
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-slate-900/40 to-slate-900/10 blur-2xl" />
        <div className="relative space-y-6 rounded-3xl border border-[color:var(--panel-border)] bg-[color:var(--panel-soft)] p-8">
          <div className="flex justify-center overflow-hidden rounded-3xl border border-[color:var(--accent-border)] bg-[color:var(--accent-soft)]">
            <img
              src="/images/IMG-20221125-WA0016.jpg"
              alt="Ashen S Maduranga"
              className="h-auto w-full max-h-48 max-w-[220px] object-contain md:max-h-44 md:max-w-[200px]"
            />
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold text-[color:var(--ink)]">
            <IconNetwork className="h-10 w-10 text-[color:var(--accent)]" />
            <span>Network Operations</span>
          </div>
          <div className="space-y-4 text-sm text-[color:var(--muted)]">
            <div className="flex items-center gap-3">
              <IconShield className="h-5 w-5 text-[color:var(--accent)]" />
              <span>Security-first mindset</span>
            </div>
            <div className="flex items-center gap-3">
              <IconServer className="h-5 w-5 text-[color:var(--accent)]" />
              <span>Reliable routing and switching</span>
            </div>
          </div>
          <div className="rounded-2xl border border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] p-4 text-sm text-[color:var(--accent)]">
            Goal: {profile.goal}
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Hero
