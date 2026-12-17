import Reveal from './Reveal'

const ICONS = [
  <svg key="a" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M9 9v11" /></svg>,
  <svg key="b" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" /></svg>,
  <svg key="c" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M7 10l3 2-3 2M12.5 15H17" /></svg>,
]

export default function Skills({ t }) {
  const s = t.skills

  return (
    <section id="skills" className="relative overflow-hidden py-14 md:py-16">
      <div className="relative max-w-4xl mx-auto px-5">
        <Reveal className="text-center mb-10">
          <p className="text-acc font-medium tracking-wide mb-2">{s.label}</p>
          <h2 className="display text-3xl md:text-4xl font-semibold text-fg">{s.title}</h2>
          <svg viewBox="0 0 120 10" className="mx-auto mt-3 w-20" aria-hidden="true">
            <path className="wl" pathLength="1" d="M2 6Q17 0 32 6T62 6T92 6T118 6" fill="none" stroke="var(--acc)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </Reveal>

        {/* المهارات */}
        <Reveal delay={100}>
          <div className="flex flex-wrap justify-center gap-x-2.5 gap-y-3 max-w-2xl mx-auto">
            {s.items.map((x, k) => (
              <span key={x} className="sk-pill" style={{ '--k': k }}>{x}</span>
            ))}
          </div>
        </Reveal>

        {/* الخدمات */}
        <Reveal delay={150} className="mt-14 md:mt-16">
          <div className="sv-head">
            <span />
            <p className="sg-t">{s.sv}</p>
            <span />
          </div>

          <div className="sv-cards">
            {s.services.map((v, k) => (
              <article key={k} className="sv-card" style={{ '--k': k }}>
                <span className="sv-ic">{ICONS[k]}</span>
                <h3 className="sv-ti display">{v.t}</h3>
                <p className="sv-de">{v.d}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}