import { useEffect, useRef } from 'react'

const rnd = (a, b) => a + Math.random() * (b - a)
const PUFFS = [[-44, 6, 22], [-18, -8, 30], [16, -4, 27], [44, 6, 21], [0, 10, 24]]

export default function Sky({ theme }) {
  const ref = useRef(null)

  useEffect(() => {
    const c = ref.current
    const x = c.getContext('2d')
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const dark = theme === 'dark'
    let w = 0, h = 0, clouds = [], bits = [], raf, t = 0

    const init = () => {
      const d = Math.min(devicePixelRatio || 1, 2)
      w = innerWidth; h = innerHeight
      c.width = w * d; c.height = h * d
      x.setTransform(d, 0, 0, d, 0, 0)
      const small = w < 700
      clouds = Array.from({ length: small ? 3 : 4 }, () => {
        const s = rnd(0.5, 1.2)
        return { x: rnd(-100, w), y: rnd(0, h * 0.9), s, v: rnd(0.08, 0.2) * s }
      })
      // الدارك: نجوم | اللايت: وردات ولمعات
     bits = Array.from({ length: dark ? (small ? 28 : 55) : (small ? 10 : 18) }, (_, i) => ({
        x: rnd(0, w),
        y: rnd(0, h),
        r: dark ? rnd(0.5, 1.4) : rnd(3, 6.5),
        p: rnd(0, 6.3),
        flower: i % 2 === 0,
        color: i % 4 < 2 ? '#c98b83' : '#7f93a8',
      }))
    }

    const cloud = (cx, cy, s) => {
      x.beginPath()
      for (const [dx, dy, r] of PUFFS) {
        x.moveTo(cx + (dx + r) * s, cy + dy * s)
        x.arc(cx + dx * s, cy + dy * s, r * s, 0, 6.283)
      }
      x.fill()
    }

    const flower = (r, color) => {
      x.fillStyle = color
      for (let i = 0; i < 5; i++) {
        const a = (i * 6.283) / 5
        x.beginPath(); x.arc(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.48, 0, 6.283); x.fill()
      }
      x.fillStyle = '#f6d9a8'
      x.beginPath(); x.arc(0, 0, r * 0.36, 0, 6.283); x.fill()
    }

    const sparkle = (r, color) => {
      x.fillStyle = color
      x.beginPath()
      x.moveTo(0, -r)
      x.quadraticCurveTo(0, 0, r, 0)
      x.quadraticCurveTo(0, 0, 0, r)
      x.quadraticCurveTo(0, 0, -r, 0)
      x.quadraticCurveTo(0, 0, 0, -r)
      x.fill()
    }

    // k = كام فريم (بحساب 60 فريم في الثانية) عدّى من آخر رسمة، عشان السرعة تفضل ثابتة
    const draw = (k = 1) => {
      t += k
      x.clearRect(0, 0, w, h)
      const sy = scrollY

      x.fillStyle = dark ? '#9db4c8' : '#8fa3b5'
      for (const cl of clouds) {
        if (!rm) { cl.x += cl.v * k; if (cl.x > w + 150) cl.x = -150 }
        const span = h + 200
        const y = ((((cl.y - sy * 0.06 * cl.s) % span) + span) % span) - 100
        x.globalAlpha = 0.1
        cloud(cl.x, y, cl.s * 1.3)
      }

      for (const b of bits) {
        const glow = 0.5 + 0.5 * Math.sin(t * 0.025 + b.p)
        const y = (((b.y - sy * 0.03) % h) + h) % h
        if (dark) {
          x.globalAlpha = 0.25 + 0.55 * glow
          x.fillStyle = '#fff'
          x.beginPath(); x.arc(b.x, y, b.r, 0, 6.283); x.fill()
        } else {
          x.save()
x.translate(b.x, y + Math.sin(t * 0.015 + b.p) * 2)
if (b.flower) {
  x.globalAlpha = 0.22 + 0.15 * glow
  x.fillStyle = b.color
  cloud(0, 0, b.r / 25)
} else {
  x.scale(0.4 + 0.2 * glow, 0.3 + 0.2 * glow)
  x.globalAlpha = 0.35 + 0.3 * glow
  sparkle(b.r * 1, '#d4a45f')
}
x.restore()
        }
      }
      x.globalAlpha = 1
    }

    // رسم 30 فريم في الثانية بدل 60: نفس الشكل تقريبًا وحمل أقل على الجهاز
    let last = 0
    const loop = (now = 0) => {
      raf = requestAnimationFrame(loop)
      const dt = now - last
      if (dt < 32) return
      last = now
      draw(Math.min(dt / 16.67, 4))
    }
    const onResize = () => { if (Math.abs(innerWidth - w) > 1 || Math.abs(innerHeight - h) > 120) { init(); if (rm) draw() } }

    init()
    if (rm) draw()
    else raf = requestAnimationFrame(loop)
    addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', onResize) }
  }, [theme])

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />
}