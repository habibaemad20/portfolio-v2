// import { useEffect, useRef } from 'react'

// export default function CloudFollower() {
//   const root = useRef(null)
//   const cloud = useRef(null)
//   const dots = useRef([])

//   useEffect(() => {
//     if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
//     const R = root.current
//     const el = cloud.current
//     const tr = dots.current

//     const target = { x: innerWidth / 2, y: innerHeight / 2 }
//     const c = { x: target.x, y: target.y, r: 0 }
//     const tail = tr.map(() => ({ x: c.x, y: c.y }))
//     let raf = 0, hideT = 0, shown = false, touch = false

//     const show = () => { if (!shown) { R.classList.add('on'); shown = true } }
//     const hide = () => { R.classList.remove('on'); shown = false }

//     const onMouse = (e) => {
//       if (e.pointerType === 'touch') return
//       touch = false
//       target.x = e.clientX; target.y = e.clientY
//       clearTimeout(hideT)
//       show()
//     }
//     const onTouch = (e) => {
//       const t = e.touches[0]
//       if (!t) return
//       touch = true
//       target.x = t.clientX; target.y = t.clientY
//       clearTimeout(hideT)
//       show()
//     }
//     const onTouchEnd = () => { clearTimeout(hideT); hideT = setTimeout(hide, 1500) }
//     const onLeave = () => { if (!touch) hide() }

//     // شرارات عند الضغط على زرار أو لينك
//     const onDown = (e) => {
//       if (!(e.target instanceof Element) || !e.target.closest('a, button')) return
//       for (let i = 0; i < 7; i++) {
//         const s = document.createElement('span')
//         s.className = 'spk'
//         s.textContent = '✦'
//         const a = (Math.PI * 2 * i) / 7 + Math.random() * 0.6
//         const d = 26 + Math.random() * 26
//         s.style.left = e.clientX + 'px'
//         s.style.top = e.clientY + 'px'
//         s.style.setProperty('--dx', Math.cos(a) * d + 'px')
//         s.style.setProperty('--dy', Math.sin(a) * d + 'px')
//         document.body.appendChild(s)
//         setTimeout(() => s.remove(), 800)
//       }
//     }

//     const loop = () => {
//       const ox = touch ? 0 : 36
//       const oy = touch ? -62 : 28
//       const tx = target.x + ox
//       const ty = target.y + oy
//       const vx = (tx - c.x) * 0.14
//       c.x += vx
//       c.y += (ty - c.y) * 0.14
//       c.r += (Math.max(-16, Math.min(16, vx * 1.5)) - c.r) * 0.2
//       el.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) translate(-50%, -50%) rotate(${c.r}deg)`

//       let px = c.x, py = c.y
//       tail.forEach((q, i) => {
//         const k = 0.24 - i * 0.05
//         q.x += (px - q.x) * k
//         q.y += (py - q.y) * k
//         tr[i].style.transform = `translate3d(${q.x}px, ${q.y + 6 + i * 3}px, 0) translate(-50%, -50%) scale(${1 - i * 0.22})`
//         px = q.x; py = q.y
//       })
//       raf = requestAnimationFrame(loop)
//     }

//     addEventListener('pointermove', onMouse, { passive: true })
//     addEventListener('touchstart', onTouch, { passive: true })
//     addEventListener('touchmove', onTouch, { passive: true })
//     addEventListener('touchend', onTouchEnd)
//     addEventListener('touchcancel', onTouchEnd)
//     document.addEventListener('mouseleave', onLeave)
//     addEventListener('pointerdown', onDown)
//     raf = requestAnimationFrame(loop)

//     return () => {
//       cancelAnimationFrame(raf)
//       clearTimeout(hideT)
//       removeEventListener('pointermove', onMouse)
//       removeEventListener('touchstart', onTouch)
//       removeEventListener('touchmove', onTouch)
//       removeEventListener('touchend', onTouchEnd)
//       removeEventListener('touchcancel', onTouchEnd)
//       document.removeEventListener('mouseleave', onLeave)
//       removeEventListener('pointerdown', onDown)
//     }
//   }, [])

//   return (
//     <div ref={root} className="cf-root" aria-hidden="true">
//       {[0, 1, 2].map((i) => (
//         <span key={i} className="cf-t" ref={(n) => (dots.current[i] = n)} />
//       ))}
//       <div ref={cloud} className="cf">
//         <svg viewBox="0 0 100 66" className="cf-svg">
//           <g fill="var(--cl-rim)">
//             <circle cx="30" cy="42" r="18" />
//             <circle cx="50" cy="30" r="22" />
//             <circle cx="72" cy="38" r="18" />
//             <rect x="14" y="38" width="72" height="24" rx="12" />
//           </g>
//           <ellipse cx="33" cy="50" rx="5" ry="3" fill="var(--acc)" opacity="0.45" />
//           <ellipse cx="67" cy="50" rx="5" ry="3" fill="var(--acc)" opacity="0.45" />
//           <circle className="cf-eye" cx="41" cy="45" r="2.8" fill="var(--pri)" />
//           <circle className="cf-eye" cx="59" cy="45" r="2.8" fill="var(--pri)" />
//           <path d="M46 51Q50 55 54 51" fill="none" stroke="var(--pri)" strokeWidth="2" strokeLinecap="round" />
//         </svg>
//       </div>
//     </div>
//   )
// }
import { useEffect, useRef } from 'react'

const HOVER = 'a, button, [role="tab"], [role="radio"], .frame, .win, .ctab, .sk-pill, .pdot'
const clamp = (v, m) => Math.max(-m, Math.min(m, v))

// شرارات بتطلع من نقطة
function sparkle(x, y, n = 7) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span')
    s.className = 'spk'
    s.textContent = '✦'
    const a = (Math.PI * 2 * i) / n + Math.random() * 0.6
    const d = 26 + Math.random() * 28
    s.style.left = x + 'px'
    s.style.top = y + 'px'
    s.style.setProperty('--dx', Math.cos(a) * d + 'px')
    s.style.setProperty('--dy', Math.sin(a) * d + 'px')
    document.body.appendChild(s)
    setTimeout(() => s.remove(), 800)
  }
}

// حلقة صغيرة من مكان الضغطة
function ripple(x, y) {
  const r = document.createElement('span')
  r.className = 'rip'
  r.style.left = x + 'px'
  r.style.top = y + 'px'
  document.body.appendChild(r)
  setTimeout(() => r.remove(), 750)
}

export default function CloudFollower() {
  const root = useRef(null)
  const cloud = useRef(null)
  const eyesG = useRef(null)
  const dots = useRef([])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const R = root.current
    const el = cloud.current
    const eg = eyesG.current
    const tr = dots.current

    const target = { x: innerWidth / 2, y: innerHeight / 2 }
    const c = { x: target.x, y: target.y, r: 0, sx: 1, sy: 1 }
    const tail = tr.map(() => ({ x: c.x, y: c.y }))

    let raf = 0, shown = false, touch = false
    let last = performance.now()
    let sleeping = false, hovering = false, transient = ''
    let lag = 0, lastScroll = scrollY
    let hideT = 0, transT = 0
    const timers = new Set()
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn() }, ms); timers.add(t); return t }

    const apply = () => { R.dataset.mood = transient || (sleeping ? 'sleepy' : hovering ? 'happy' : 'normal') }
    const mood = (m, ms) => {
      transient = m
      clearTimeout(transT)
      apply()
      if (ms) transT = later(() => { transient = ''; apply() }, ms)
    }
    const show = () => { if (!shown) { R.classList.add('on'); shown = true } }
    const hide = () => { R.classList.remove('on'); shown = false }

    // ===== الحركة =====
    const onMouse = (e) => {
      if (e.pointerType === 'touch') return
      touch = false
      target.x = e.clientX
      target.y = e.clientY
      last = performance.now()
      clearTimeout(hideT)
      show()
      if (sleeping) { sleeping = false; mood('surprised', 700) }
    }
    const onTouch = (e) => {
      const t = e.touches[0]
      if (!t) return
      touch = true
      target.x = t.clientX
      target.y = t.clientY
      clearTimeout(hideT)
      show()
    }
    const onTouchEnd = () => { clearTimeout(hideT); hideT = later(hide, 1500) }
    const onLeave = () => { if (!touch) hide() }

    // فرحانة لما تعدّي على حاجة تتضغط
    const onOver = (e) => {
      hovering = e.target instanceof Element && !!e.target.closest(HOVER)
      apply()
    }
    // بتتبعّج لما تضغطي
    const onDown = (e) => {
      R.classList.add('press')
      mood('surprised', 420)
      ripple(e.clientX, e.clientY)
      if (e.target instanceof Element && e.target.closest('a, button')) sparkle(e.clientX, e.clientY)
    }
    const onUp = () => R.classList.remove('press')

    // بتتأخر مع السكرول
    const onScroll = () => {
      const d = scrollY - lastScroll
      lastScroll = scrollY
      lag = clamp(lag - d * 0.5, 34)
    }

    // بتنام لو الماوس ساكن
    const idle = setInterval(() => {
      if (shown && !touch && !sleeping && performance.now() - last > 6000) {
        sleeping = true
        apply()
      }
    }, 1000)

    const loop = () => {
      const ox = touch ? 0 : 36
      const oy = touch ? -62 : 28
      const vx = (target.x + ox - c.x) * 0.14
      const vy = (target.y + oy - c.y) * 0.14
      c.x += vx
      c.y += vy
      c.r += (clamp(vx * 1.5, 16) - c.r) * 0.2

      // بتتمطّط مع السرعة
      const sp = Math.hypot(vx, vy)
      c.sx += (1 + Math.min(sp * 0.012, 0.22) - c.sx) * 0.2
      c.sy += (1 - Math.min(sp * 0.008, 0.14) - c.sy) * 0.2
      lag *= 0.9

      el.style.transform = `translate3d(${c.x}px, ${c.y + lag}px, 0) translate(-50%, -50%) rotate(${c.r}deg) scale(${c.sx}, ${c.sy})`
      eg.style.transform = `translate(${clamp((target.x - c.x) / 28, 2.4)}px, ${clamp((target.y - c.y) / 28, 2.4)}px)`

      let px = c.x, py = c.y + lag
      tail.forEach((q, i) => {
        const k = 0.24 - i * 0.05
        q.x += (px - q.x) * k
        q.y += (py - q.y) * k
        tr[i].style.transform = `translate3d(${q.x}px, ${q.y + 6 + i * 3}px, 0) translate(-50%, -50%) scale(${1 - i * 0.22})`
        px = q.x
        py = q.y
      })
      raf = requestAnimationFrame(loop)
    }

    addEventListener('pointermove', onMouse, { passive: true })
    addEventListener('pointerover', onOver, { passive: true })
    addEventListener('pointerdown', onDown)
    addEventListener('pointerup', onUp)
    addEventListener('pointercancel', onUp)
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('touchstart', onTouch, { passive: true })
    addEventListener('touchmove', onTouch, { passive: true })
    addEventListener('touchend', onTouchEnd)
    addEventListener('touchcancel', onTouchEnd)
    document.addEventListener('mouseleave', onLeave)
    apply()
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(idle)
      timers.forEach(clearTimeout)
      removeEventListener('pointermove', onMouse)
      removeEventListener('pointerover', onOver)
      removeEventListener('pointerdown', onDown)
      removeEventListener('pointerup', onUp)
      removeEventListener('pointercancel', onUp)
      removeEventListener('scroll', onScroll)
      removeEventListener('touchstart', onTouch)
      removeEventListener('touchmove', onTouch)
      removeEventListener('touchend', onTouchEnd)
      removeEventListener('touchcancel', onTouchEnd)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={root} className="cf-root" data-mood="normal" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} className="cf-t" ref={(n) => (dots.current[i] = n)} />
      ))}

      <div ref={cloud} className="cf">
        <svg viewBox="0 0 100 66" className="cf-svg">
          <g fill="var(--cl-rim)">
            <circle cx="30" cy="42" r="18" />
            <circle cx="50" cy="30" r="22" />
            <circle cx="72" cy="38" r="18" />
            <rect x="14" y="38" width="72" height="24" rx="12" />
          </g>
          <ellipse cx="33" cy="50" rx="5" ry="3" fill="var(--acc)" opacity="0.45" />
          <ellipse cx="67" cy="50" rx="5" ry="3" fill="var(--acc)" opacity="0.45" />

          {/* العيون اللي بتبص ناحية الماوس */}
          <g ref={eyesG}>
            <g className="eN">
              <circle className="cf-eye" cx="41" cy="45" r="2.8" fill="var(--pri)" />
              <circle className="cf-eye" cx="59" cy="45" r="2.8" fill="var(--pri)" />
            </g>
            <g className="eW">
              <circle cx="41" cy="45" r="3.8" fill="var(--pri)" />
              <circle cx="59" cy="45" r="3.8" fill="var(--pri)" />
              <circle cx="40" cy="43.8" r="1.1" fill="var(--bg)" />
              <circle cx="58" cy="43.8" r="1.1" fill="var(--bg)" />
            </g>
          </g>
          <g className="eH" fill="none" stroke="var(--pri)" strokeWidth="2.2" strokeLinecap="round">
            <path d="M37.5 46Q41 41 44.5 46" />
            <path d="M55.5 46Q59 41 62.5 46" />
          </g>
          <g className="eC" fill="none" stroke="var(--pri)" strokeWidth="2.2" strokeLinecap="round">
            <path d="M37.5 45Q41 48.5 44.5 45" />
            <path d="M55.5 45Q59 48.5 62.5 45" />
          </g>

          {/* الفم */}
          <path className="mS" d="M46 51Q50 55 54 51" fill="none" stroke="var(--pri)" strokeWidth="2" strokeLinecap="round" />
          <path className="mB" d="M44 50Q50 60 56 50Z" fill="var(--pri)" />
          <ellipse className="mO" cx="50" cy="53" rx="2.6" ry="3.2" fill="var(--pri)" />
          <path className="mF" d="M47.5 52.5H52.5" stroke="var(--pri)" strokeWidth="2" strokeLinecap="round" />

          <text className="zzz" x="72" y="20" fontSize="11" fontWeight="700" fill="var(--pri)">z<tspan x="80" y="10" fontSize="8">z</tspan></text>
        </svg>
      </div>
    </div>
  )
}