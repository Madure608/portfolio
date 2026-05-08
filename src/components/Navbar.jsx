const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Labs', href: '#labs' },
  { label: 'Education', href: '#education' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = ({ isDark, onToggle }) => (
  <header className="sticky top-0 z-50 border-b border-[color:var(--panel-border)] bg-[color:var(--panel-soft)] backdrop-blur">
    <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
      <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-[color:var(--ink)]">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] text-[color:var(--accent)]">
          ASM
        </span>
        <span className="hidden md:inline">Network Portfolio</span>
      </div>
      <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.3em] text-[color:var(--muted)] md:flex">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="hover:text-[color:var(--accent)]"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        onClick={onToggle}
        className="rounded-full border border-[color:var(--panel-border)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ink)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
        aria-label="Toggle dark mode"
      >
        {isDark ? 'Dark' : 'Light'}
      </button>
    </div>
  </header>
)

export default Navbar
