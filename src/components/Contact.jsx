import SectionHeading from './SectionHeading'
import { Icon } from './Icons'
import { contacts } from '../data/portfolioData'

const Contact = () => (
  <section id="contact" className="section">
    <SectionHeading title="Contact" subtitle="Get In Touch" />
    <div className="grid gap-6 md:grid-cols-2">
      {contacts.map((item) => (
        <div
          key={item.label}
          className="flex items-start gap-4 rounded-2xl border border-[color:var(--panel-border)] bg-[color:var(--panel-soft)] p-6"
        >
          <Icon name={item.icon} className="h-9 w-9 text-[color:var(--accent)]" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
              {item.label}
            </p>
            {item.href ? (
              <a
                className="mt-2 inline-flex text-sm text-[color:var(--muted)] transition hover:text-[color:var(--accent)]"
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {item.value}
              </a>
            ) : (
              <p className="mt-2 text-sm text-[color:var(--muted)]">
                {item.value}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default Contact
