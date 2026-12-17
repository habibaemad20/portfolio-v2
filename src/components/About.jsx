import { useState, useRef, useEffect } from 'react'
import Reveal from './Reveal'

const LIFT = ['', 'mt-5', 'mt-1.5']

const Star = ({ style, d = 0 }) => (
  <span className="twinkle absolute text-acc text-sm opacity-70 pointer-events-none" style={{ ...style, animationDelay: d + 's' }} aria-hidden="true">✦</span>
)

export default function About({ t }) {
  const a = t.about
  const [i, setI] = useState(0)        // التبويب المختار
  const [shown, setShown] = useState(0) // المحتوى المعروض
  const [out, setOut] = useState(false)
  const [dir, setDir] = useState(1)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const pick = (k) => {
    if (k === i) return
    const rtl = document.documentElement.dir === 'rtl'
    setDir((k > i ? 1 : -1) * (rtl ? -1 : 1))
    setI(k)
    setOut(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => { setShown(k); setOut(false) }, 220)
  }

  const c = a.cards[shown]

  return (
    <section id="about" className="relative overflow-hidden py-14 md:py-16">
      <span className="puff p1" />
      <span className="puff p2" />
      <Star style={{ top: '9%', insetInlineStart: '12%' }} />
      <Star style={{ top: '22%', insetInlineEnd: '10%' }} d={0.8} />
      <Star style={{ bottom: '14%', insetInlineStart: '8%' }} d={1.6} />

      <div className="relative max-w-3xl mx-auto px-5">
        <Reveal className="text-center mb-9">
          <p className="text-acc font-medium tracking-wide mb-2">{a.label}</p>
          <h2 className="display text-3xl md:text-4xl font-semibold text-fg">{a.title}</h2>
          <svg viewBox="0 0 120 10" className="mx-auto mt-3 w-20" aria-hidden="true">
            <path className="wl" pathLength="1" d="M2 6Q17 0 32 6T62 6T92 6T118 6" fill="none" stroke="var(--acc)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </Reveal>

        <Reveal delay={100}>
          {/* غيمات التبويب */}
          <div role="tablist" className="grid grid-cols-3 gap-2 sm:gap-4 max-w-xl mx-auto items-start">
            {a.cards.map((x, k) => (
              <div key={k} className={'tabin ' + LIFT[k]} style={{ '--k': k }}>
                <div className={'cwrap block w-full ' + (k % 2 ? 'float-b' : 'float-a')}>
                  <button role="tab" aria-selected={k === i} onClick={() => pick(k)} className={'ctab' + (k === i ? ' on' : '')}>
                    {x.t}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* الغيمة الكبيرة في النص */}
       <div className="cwrap !block w-full mt-5 max-w-[31rem] mx-auto float-b">
            <div key={shown} role="tabpanel" className={'tpanel' + (out ? ' out' : '')} style={{ '--dir': dir }}>
              <div className="swap">
                {c.h && <p className="display text-lg font-semibold ab-hi mb-1.5">{c.h}</p>}
                <div className="space-y-1.5 text-[0.76rem] sm:text-[0.83rem] leading-relaxed ab-p">
                  {c.p.map((line, j) => <p key={j}>{line}</p>)}
                </div>

                {c.tags && (
                  <div className="flex flex-wrap justify-center gap-1.5 mt-3">
                    {c.tags.map((x) => <span key={x} className="gtag">{x}</span>)}
                  </div>
                )}

                {c.loop && (
                  <div className="loop">
                    {c.loop.map((s, k) => <span key={k} style={{ '--i': k }}>{s}</span>)}
                  </div>
                )}

                {c.plane && (
                  <div className="flyline" aria-hidden="true">
                    <svg viewBox="0 0 34 24" className="mini-plane">
                      <path d="M0 3L34 12L0 21L8 12Z" fill="var(--pri)" />
                      <path d="M8 12L34 12L0 21Z" fill="var(--acc)" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}