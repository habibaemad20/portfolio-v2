import { useEffect } from 'react'

// حركة مع السكرول (parallax للغيوم) وميل الكروت مع الماوس
export default function useMotion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0

    const parallax = () => {
      raf = 0
      document.querySelectorAll('.puff:not(.win-puff)').forEach((el, i) => {
        const r = el.parentElement.getBoundingClientRect()
        const d = r.top + r.height / 2 - innerHeight / 2
        el.style.translate = `0 ${d * (i % 2 ? 0.12 : -0.08)}px`
      })
    }
    const onScroll = () => { raf ||= requestAnimationFrame(parallax) }

    let card = null
    const reset = () => {
      card?.style.removeProperty('--rx')
      card?.style.removeProperty('--ry')
      card = null
    }
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const el = e.target.closest?.('.frame, .win, .sv-card') || null
      if (el !== card) reset()
      if (!el) return
      card = el
      const r = el.getBoundingClientRect()
      el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 12 + 'deg')
      el.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 12 + 'deg')
    }

    parallax()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', onScroll)
      removeEventListener('pointermove', onMove)
      reset()
    }
  }, [])
}