import { useEffect, useRef } from 'react'

export default function CloudFollower() {
  const root = useRef(null)
  const cloud = useRef(null)
  const dots = useRef([])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const R = root.current
    const el = cloud.current
    const tr = dots.current

    const target = { x: innerWidth / 2, y: innerHeight / 2 }
    const c = { x: target.x, y: target.y, r: 0 }
    const tail = tr.map(() => ({ x: c.x, y: c.y }))
    let raf = 0, hideT = 0, shown = false, touch = false

    const show = () => { if (!shown) { R.classList.add('on'); shown = true } }
    const hide = () => { R.classList.remove('on'); shown = false }

    const onMouse = (e) => {
      if (e.pointerType === 'touch') return
      touch = false
      target.x = e.clientX; target.y = e.clientY
      clearTimeout(hideT)
      show()
    }
    const onTouch = (e) => {
      const t = e.touches[0]
      if (!t) return
      touch = true
      target.x = t.clientX; target.y = t.clientY
      clearTimeout(hideT)
      show()
    }
    const onTouchEnd = () => { clearTimeout(hideT); hideT = setTimeout(hide, 1500) }
    const onLeave = () => { if (!touch) hide() }

    // شرارات عند الضغط على زرار أو لينك
    const onDown = (e) => {
      if (!(e.target instanceof Element) || !e.target.closest('a, button')) return
      for (let i = 0; i < 7; i++) {
        const s = document.createElement('span')
        s.className = 'spk'
        s.textContent = '✦'
        const a = (Math.PI * 2 * i) / 7 + Math.random() * 0.6
        const d = 26 + Math.random() * 26
        s.style.left = e.clientX + 'px'
        s.style.top = e.clientY + 'px'
        s.style.setProperty('--dx', Math.cos(a) * d + 'px')
        s.style.setProperty('--dy', Math.sin(a) * d + 'px')
        document.body.appendChild(s)
        setTimeout(() => s.remove(), 800)
      }
    }

    const loop = () => {
      const ox = touch ? 0 : 36
      const oy = touch ? -62 : 28
      const tx = target.x + ox
      const ty = target.y + oy
      const vx = (tx - c.x) * 0.14
      c.x += vx
      c.y += (ty - c.y) * 0.14
      c.r += (Math.max(-16, Math.min(16, vx * 1.5)) - c.r) * 0.2
      el.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) translate(-50%, -50%) rotate(${c.r}deg)`

      let px = c.x, py = c.y
      tail.forEach((q, i) => {
        const k = 0.24 - i * 0.05
        q.x += (px - q.x) * k
        q.y += (py - q.y) * k
        tr[i].style.transform = `translate3d(${q.x}px, ${q.y + 6 + i * 3}px, 0) translate(-50%, -50%) scale(${1 - i * 0.22})`
        px = q.x; py = q.y
      })
      raf = requestAnimationFrame(loop)
    }

    addEventListener('pointermove', onMouse, { passive: true })
    addEventListener('touchstart', onTouch, { passive: true })
    addEventListener('touchmove', onTouch, { passive: true })
    addEventListener('touchend', onTouchEnd)
    addEventListener('touchcancel', onTouchEnd)
    document.addEventListener('mouseleave', onLeave)
    addEventListener('pointerdown', onDown)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(hideT)
      removeEventListener('pointermove', onMouse)
      removeEventListener('touchstart', onTouch)
      removeEventListener('touchmove', onTouch)
      removeEventListener('touchend', onTouchEnd)
      removeEventListener('touchcancel', onTouchEnd)
      document.removeEventListener('mouseleave', onLeave)
      removeEventListener('pointerdown', onDown)
    }
  }, [])

  return (
    <div ref={root} className="cf-root" aria-hidden="true">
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
          <circle className="cf-eye" cx="41" cy="45" r="2.8" fill="var(--pri)" />
          <circle className="cf-eye" cx="59" cy="45" r="2.8" fill="var(--pri)" />
          <path d="M46 51Q50 55 54 51" fill="none" stroke="var(--pri)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  )
}