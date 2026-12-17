import { useEffect, useRef } from 'react'

export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('in')
      return
    }
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); o.disconnect() }
    }, { threshold: 0.15 })
    o.observe(el)
    return () => o.disconnect()
  }, [])

  return (
    <div ref={ref} className={'rv ' + className} style={{ transitionDelay: delay + 'ms' }}>
      {children}
    </div>
  )
}