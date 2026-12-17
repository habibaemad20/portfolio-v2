import { useState, useEffect } from 'react'
import Reveal from './Reveal'
import { X } from '../extra'
import { certs } from '../data'

const Medal = () => (
  <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="9" r="5" /><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5L15 13.5" />
  </svg>
)

export default function Certs({ lang }) {
  const c = X[lang].certs
  const [open, setOpen] = useState(null)

  // Esc بيقفل، والصفحة ما بتتحركش وراها
  useEffect(() => {
    if (open === null) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open])

  const cur = open !== null ? certs[open] : null

  return (
    <section id="certs" className="relative overflow-hidden py-14 md:py-16">
      <div className="relative max-w-5xl mx-auto px-5">
        <Reveal className="text-center mb-10">
          <p className="text-acc font-medium tracking-wide mb-2">{c.label}</p>
          <h2 className="display text-3xl md:text-4xl font-semibold text-fg">{c.title}</h2>
          <svg viewBox="0 0 120 10" className="mx-auto mt-3 w-20" aria-hidden="true">
            <path className="wl" pathLength="1" d="M2 6Q17 0 32 6T62 6T92 6T118 6" fill="none" stroke="var(--acc)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <p className="mt-4 text-[0.92rem] text-mut max-w-md mx-auto">{c.sub}</p>
        </Reveal>

        <Reveal delay={100}>
          <div className="wall">
            {certs.map((x, k) => (
              <button
                key={x.id}
                className={'frame' + (x.img ? '' : ' ph')}
                onClick={() => x.img && setOpen(k)}
                aria-label={x.t[lang]}
                disabled={!x.img}
              >
                <span className="ctape" />
                <span className="frame-pic">
                  {x.img ? (
                    <img src={x.img} alt={x.t[lang]} loading="lazy" draggable={false} />
                  ) : (
                    <span className="frame-ph"><Medal /><small>{c.soon}</small></span>
                  )}
                </span>
                <span className="frame-cap">
                  <b>{x.t[lang]}</b>
                  <span>{x.org}</span>
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {cur && (
        <div className="lbx" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="lbx-in" onClick={(e) => e.stopPropagation()}>
            <img src={cur.img} alt={cur.t[lang]} />
            <p className="lbx-cap"><b>{cur.t[lang]}</b> · {cur.org}</p>
            <button className="lbx-x" onClick={() => setOpen(null)} aria-label={c.close}>×</button>
          </div>
        </div>
      )}
    </section>
  )
}