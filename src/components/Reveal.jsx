import { useEffect, useRef } from 'react'

// variant: 'up' (الافتراضي) | 'down' | 'start' | 'end' | 'zoom'
export default function Reveal({ children, delay = 0, className = '', variant = 'up' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('in')
      return
    }
    const o = new IntersectionObserver(
      ([e]) => {
        // الأقسام الطويلة: كفاية إن نص الشاشة تقريبًا يبقى جواها
        const seen = e.intersectionRatio >= 0.1 || e.intersectionRect.height >= innerHeight * 0.35
        if (e.isIntersecting && seen) {
          el.classList.add('in')
          o.disconnect()
        }
      },
      { threshold: [0, 0.1, 0.25], rootMargin: '0px 0px -6% 0px' },
    )
    o.observe(el)
    return () => o.disconnect()
  }, [])

  return (
    <div ref={ref} data-v={variant} className={'rv ' + className} style={{ transitionDelay: delay + 'ms' }}>
      {children}
    </div>
  )
}