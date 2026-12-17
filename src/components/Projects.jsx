import { useState, useRef, useEffect } from 'react'
import Reveal from './Reveal'
import Btn from './Btn'
import { projects } from '../data'

const Star = ({ style, d = 0 }) => (
  <span className="twinkle absolute text-acc text-sm opacity-70 pointer-events-none" style={{ ...style, animationDelay: d + 's' }} aria-hidden="true">✦</span>
)

const Chev = ({ next }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={next ? 'M6 3l5 5-5 5' : 'M10 3L5 8l5 5'} />
  </svg>
)

// الدومين اللي بيظهر في شريط عنوان النافذة
const host = (u) => {
  try {
    const x = new URL(u)
    return x.host + (x.pathname === '/' ? '' : x.pathname.replace(/\/$/, ''))
  } catch {
    return u
  }
}

export default function Projects({ t, lang }) {
  const p = t.projects
  const rtl = lang === 'ar'
  const [f, setF] = useState('all')
  const [can, setCan] = useState(false)               // في كروت أكتر من اللي بيتسع؟
  const [edge, setEdge] = useState({ s: true, e: true })
  const [act, setAct] = useState(0)                   // رقم الكارت الحالي
  const track = useRef(null)
  const drag = useRef({ on: false, x: 0, s: 0, moved: false })
  const list = projects.filter((x) => f === 'all' || x.cats.includes(f))

  const measure = () => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const pos = Math.abs(el.scrollLeft)
    setCan(max > 4)
    setEdge({ s: pos < 4, e: max - pos < 4 })

    const cards = el.querySelectorAll('.wcard')
    const tr = el.getBoundingClientRect()
    const mid = tr.left + tr.width / 2
    let best = 0, bd = Infinity
    cards.forEach((c, k) => {
      const r = c.getBoundingClientRect()
      const d = Math.abs(r.left + r.width / 2 - mid)
      if (d < bd) { bd = d; best = k }
    })
    if (pos < 4) best = 0
    else if (max - pos < 4) best = cards.length - 1
    setAct(best)
  }

  // روح للكارت رقم k
  const go = (k) => {
    const el = track.current
    const c = el.querySelectorAll('.wcard')[k]
    if (!c) return
    const tr = el.getBoundingClientRect()
    const r = c.getBoundingClientRect()
    el.scrollBy({ left: r.left + r.width / 2 - (tr.left + tr.width / 2), behavior: 'smooth' })
  }
    // خطوة ثابتة بعرض كارت (والاتجاه بيتعكس في العربي)
  const stepBy = (d) => {
    const el = track.current
    const c = el.querySelector('.wcard')
    const gap = parseFloat(getComputedStyle(el.firstElementChild).columnGap) || 22
    const step = c ? c.offsetWidth + gap : 280
    el.scrollBy({ left: d * step * (rtl ? -1 : 1), behavior: 'smooth' })
  }
  const prev = () => stepBy(-1)
  const next = () => stepBy(1)
  useEffect(() => {
    track.current.scrollTo({ left: 0 })
    const id = requestAnimationFrame(measure)
    addEventListener('resize', measure)
    return () => { cancelAnimationFrame(id); removeEventListener('resize', measure) }
  }, [f, lang])

  // الكيبورد
  const onKey = (e) => {
    const fwd = rtl ? 'ArrowLeft' : 'ArrowRight'
    const back = rtl ? 'ArrowRight' : 'ArrowLeft'
    if (e.key === fwd) { e.preventDefault(); next() }
    if (e.key === back) { e.preventDefault(); prev() }
  }

  // سحب بالماوس (اللمس بيشتغل عادي)
  const down = (e) => {
    if (e.pointerType !== 'mouse') return
    const el = track.current
    drag.current = { on: true, x: e.clientX, s: el.scrollLeft, moved: false }
    el.style.scrollSnapType = 'none'
    el.classList.add('grab')
  }
  const mv = (e) => {
    const d = drag.current
    if (!d.on) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 4) d.moved = true
    track.current.scrollLeft = d.s - dx
  }
  const up = () => {
    if (!drag.current.on) return
    drag.current.on = false
    track.current.style.scrollSnapType = ''
    track.current.classList.remove('grab')
  }
  const blockClick = (e) => {
    if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false }
  }

  return (
    <section id="projects" className="relative overflow-hidden py-12 md:py-14">
      <span className="puff p1" />
      <span className="puff p2" />
      <Star style={{ top: '9%', insetInlineStart: '10%' }} />
      <Star style={{ top: '26%', insetInlineEnd: '8%' }} d={1.1} />
      <Star style={{ bottom: '10%', insetInlineStart: '14%' }} d={1.8} />

      <div className="relative max-w-5xl lg:max-w-6xl mx-auto px-5">
        <Reveal className="text-center mb-7">
          <p className="text-acc font-medium tracking-wide mb-2">{p.label}</p>
          <h2 className="display text-3xl md:text-4xl font-semibold text-fg">{p.title}</h2>
          <svg viewBox="0 0 120 10" className="mx-auto mt-3 w-20" aria-hidden="true">
            <path className="wl" pathLength="1" d="M2 6Q17 0 32 6T62 6T92 6T118 6" fill="none" stroke="var(--acc)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </Reveal>

        <Reveal delay={100}>
          {/* غيمات الفلتر */}
          <div role="tablist" className="fchips">
            {Object.entries(p.f).map(([k, label], n) => (
              <div key={k} className="fchip tabin" style={{ '--k': n }}>
                <div className={'cwrap block w-full ' + (n % 2 ? 'float-b' : 'float-a')}>
                  <button role="tab" aria-selected={k === f} onClick={() => setF(k)} className={'ctab' + (k === f ? ' on' : '')}>
                    {label}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* الصف الأفقي + أسهم الديسكتوب */}
          <div className="pwrap">
            {can && (
              <button className="parrow pa-prev" onClick={prev} disabled={edge.s} aria-label="Previous">
                <Chev />
              </button>
            )}

            <div
              ref={track}
              className="ptrack"
              tabIndex={0}
              onScroll={measure}
              onKeyDown={onKey}
              onPointerDown={down}
              onPointerMove={mv}
              onPointerUp={up}
              onPointerLeave={up}
              onClickCapture={blockClick}
            >
              <div key={f} className="prow">
                {list.map((x, n) => {
                  const ux = x.type === 'design'
                  return (
                    <article key={x.id} className="wcard pop">
                      <div className={'wwrap ' + (n % 2 ? 'float-b' : 'float-a')}>
                        <a className="win" href={x.live} target="_blank" rel="noreferrer" aria-label={x[lang].t} draggable={false}>
                          <div className="win-bar">
                            <i /><i /><i />
                            <span className="win-url">{host(x.live)}</span>
                          </div>
                          <div className="win-body">
                            <span className="pemoji">{x.emoji}</span>
                            {x.img && (
                              <img src={x.img} alt="" loading="lazy" draggable={false}
                                onError={(e) => { e.currentTarget.style.display = 'none' }} />
                            )}
                          </div>
                        </a>
                        <span className="puff win-puff" />
                      </div>

                      <h3 className="display text-lg font-semibold text-fg mt-4">{x[lang].t}</h3>
                      <p className="text-[0.82rem] leading-relaxed text-mut mt-1">{x[lang].d}</p>
                      <div className="flex flex-wrap justify-center gap-1.5 mt-2.5">
                        {x.tech.map((s) => <span key={s} className="gtag">{s}</span>)}
                      </div>
                      <div className="pbtns flex justify-center gap-2 mt-3.5">
                        <Btn href={x.live} external>{ux ? p.proto : p.live}</Btn>
                        <Btn href={x.repo} external variant="ghost">{ux ? p.case : p.code}</Btn>
                      </div>
                    </article>
                  )
                })}

                {list.length === 0 && (
                  <div className="wcard pop">
                    <div className="cwrap !block w-full float-b"><div className="psoon"><span>✦ {p.empty}</span></div></div>
                  </div>
                )}
              </div>
            </div>

            {can && (
              <button className="parrow pa-next" onClick={next} disabled={edge.e} aria-label="Next">
                <Chev next />
              </button>
            )}
          </div>

          {/* نقط التنقل: غيمة صغيرة للحالي */}
          {can && (
            <div className="pdots" role="tablist" aria-label="projects">
              {list.map((x, k) => (
                <button key={x.id} role="tab" aria-selected={k === act} aria-label={x[lang].t} onClick={() => go(k)} className={'pdot' + (k === act ? ' on' : '')} />
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}