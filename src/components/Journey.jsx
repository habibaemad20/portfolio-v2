import { useState, useRef, useEffect } from 'react'
import Reveal from './Reveal'

const PATH = 'M80 120 C200 20 300 20 400 110 S600 200 700 110 S840 30 920 90'

const Star = ({ style, d = 0 }) => (
  <span className="twinkle absolute text-acc text-sm opacity-70 pointer-events-none" style={{ ...style, animationDelay: d + 's' }} aria-hidden="true">✦</span>
)

export default function Journey({ t, lang }) {
  const j = t.journey
  const stops = j.stops
  const N = stops.length
  const rtl = lang === 'ar'

  const [i, setI] = useState(0)
  const [shown, setShown] = useState(0)
  const [out, setOut] = useState(false)
  const [dir, setDir] = useState(1)
  const [pts, setPts] = useState(null)
  const [len, setLen] = useState(0)

  const timer = useRef(0)
  const raf = useRef(0)
  const dist = useRef(0)
  const pathRef = useRef(null)
  const fgRef = useRef(null)
  const planeRef = useRef(null)
  const boxRef = useRef(null)
  const placeRef = useRef(() => {})

  // قياس المسار ومواقع المحطات
  useEffect(() => {
    const p = pathRef.current
    const L = p.getTotalLength()
    setLen(L)
    fgRef.current.style.strokeDasharray = L
    setPts(Array.from({ length: N }, (_, k) => {
      const pt = p.getPointAtLength((L * k) / (N - 1))
      return { x: pt.x, y: pt.y }
    }))
  }, [N])

  // مكان الطيارة والخط المتملي عند مسافة d
  const place = (d) => {
    const p = pathRef.current
    if (!p || !boxRef.current || !len) return
    const a = p.getPointAtLength(d)
    const b = p.getPointAtLength(Math.min(len, d + 2))
     const sx = boxRef.current.clientWidth / 1000
    const sy = boxRef.current.clientHeight / 220
    const x = (rtl ? 1000 - a.x : a.x) * sx
    const y = a.y * sy
    const ang = (Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx) * 180) / Math.PI
    planeRef.current.style.transform = `translate(${x - 15}px, ${y - 24}px) ${rtl ? 'scaleX(-1) ' : ''}rotate(${ang}deg)`
    fgRef.current.style.strokeDashoffset = len - d
  }
  placeRef.current = place

  // الطيارة بتطير للمحطة المختارة
  useEffect(() => {
    if (!len) return
    const target = (len * i) / (N - 1)
    const from = dist.current
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (rm) { dist.current = target; place(target); return }
    const t0 = performance.now()
    const dur = Math.min(1300, 500 + (Math.abs(target - from) / len) * 1400)
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur)
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2
      const d = from + (target - from) * e
      dist.current = d
      place(d)
      if (k < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
  }, [i, len, rtl])

  useEffect(() => {
    const onResize = () => placeRef.current(dist.current)
    addEventListener('resize', onResize)
    return () => { removeEventListener('resize', onResize); clearTimeout(timer.current) }
  }, [])

  const pick = (k) => {
    if (k === i) return
    setDir(k > i ? 1 : -1)
    setI(k)
    setOut(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => { setShown(k); setOut(false) }, 220)
  }
  const go = (n) => pick(Math.min(N - 1, Math.max(0, i + n)))

  const c = stops[shown]

  const node = (k, cls) => (
    <div key={k} className="tabin" style={{ '--k': k }}>
      <div className={'cwrap block ' + (k % 2 ? 'float-b' : 'float-a')}>
        <button role="tab" aria-selected={k === i} onClick={() => pick(k)} className={'ctab snode' + (k === i ? ' on' : '') + cls}>
          0{k + 1}
        </button>
      </div>
    </div>
  )

  return (
    <section id="journey" className="relative overflow-hidden py-10 md:py-10">
      <span className="puff p1" />
      <span className="puff p2" />
      <Star style={{ top: '8%', insetInlineEnd: '14%' }} />
      <Star style={{ top: '30%', insetInlineStart: '7%' }} d={1} />
      <Star style={{ bottom: '12%', insetInlineEnd: '9%' }} d={1.7} />

      <div className="relative max-w-5xl mx-auto px-5">
        <Reveal className="text-center mb-5">
          {/* <p className="text-acc font-medium tracking-wide mb-2">{j.label}</p> */}
          <h2 className="display text-3xl md:text-4xl font-semibold text-fg">{j.title}</h2>
          <svg viewBox="0 0 120 10" className="mx-auto mt-3 w-20" aria-hidden="true">
            <path className="wl" pathLength="1" d="M2 6Q17 0 32 6T62 6T92 6T118 6" fill="none" stroke="var(--acc)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </Reveal>

        <Reveal delay={100}>
          {/* المسار والطيارة (كمبيوتر) */}
          <div ref={boxRef} className="jbox hidden md:block" role="tablist">
            <svg viewBox="0 0 1000 220" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none" style={{ transform: rtl ? 'scaleX(-1)' : 'none' }} aria-hidden="true">
              <path ref={pathRef} d={PATH} fill="none" stroke="var(--acc)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 11" opacity="0.5" />
              <path ref={fgRef} d={PATH} fill="none" stroke="var(--acc)" strokeWidth="3" strokeLinecap="round" />
            </svg>

            {pts && pts.map((p, k) => (
              <div key={k} className="jnode" style={{ left: (rtl ? 1000 - p.x : p.x) / 10 + '%', top: p.y / 2.2 + '%' }}>
                {node(k, '')}
                <span className={'jlabel' + (k === i ? ' on' : '')}>{stops[k].t}</span>
              </div>
            ))}

            <div ref={planeRef} className="jplane" aria-hidden="true">
              <svg viewBox="0 0 34 24" className="w-full h-full">
                <path d="M0 3L34 12L0 21L8 12Z" fill="var(--pri)" />
                <path d="M8 12L34 12L0 21Z" fill="var(--acc)" />
              </svg>
            </div>
          </div>

          {/* الغيمات المرقّمة (موبايل) */}
          <div className="jnum md:hidden" role="tablist">
            {stops.map((_, k) => node(k, ''))}
          </div>

          {/* الغيمة الكبيرة */}
          <div className="cwrap !block w-full max-w-[31rem] mx-auto mt-3 md:mt-1 float-b">
            <div key={shown} role="tabpanel" className={'tpanel' + (out ? ' out' : '')} style={{ '--dir': dir }}>
              <div className="swap">
                <p className="text-[0.68rem] tracking-[0.2em] uppercase font-semibold ab-hi mb-1">
                  {j.station} 0{shown + 1} / 0{N}
                </p>
                <p className="display text-lg font-semibold ab-hi mb-1.5">{c.t}</p>
                <p className="text-[0.76rem] sm:text-[0.83rem] leading-relaxed ab-p">{c.d}</p>
                <div className="flex flex-wrap justify-center gap-1.5 mt-3">
                  {c.tags.map((x) => <span key={x} className="gtag">{x}</span>)}
                </div>
              </div>
            </div>
          </div>

          {/* السابق والتالي */}
          <div className="flex justify-center gap-3 mt-6">
            <button className="cbtn ghost jbtn" onClick={() => go(-1)} disabled={i === 0}>
              <span className="liquid" /><span>{j.prev}</span>
            </button>
            <button className="cbtn solid jbtn" onClick={() => go(1)} disabled={i === N - 1}>
              <span className="liquid" /><span>{j.next}</span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}