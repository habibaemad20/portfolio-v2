import { useRef } from 'react'

export default function Btn({ href, download, variant = 'solid', cloud = false, external = false, className = '', children }) {
  const ref = useRef(null)

  const origin = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--ox', e.clientX - r.left + 'px')
    ref.current.style.setProperty('--oy', e.clientY - r.top + 'px')
  }

  const isAr = /[\u0600-\u06FF]/.test(children)
  const parts = isAr ? children.split(' ') : [...children]

  const link = (
    <a
    target={external ? '_blank' : undefined}
rel={external ? 'noreferrer' : undefined}
      ref={ref}
      href={href}
      download={download}
      onMouseEnter={origin}
      onMouseLeave={origin}
      className={'cbtn ' + variant + (cloud ? ' cl' : '')}
    >
      <span className="liquid" />
      <span className="lbl">
        {parts.map((p, i) => (
          <span key={i} className="lt" style={{ '--i': i }}>
            {isAr ? p + (i < parts.length - 1 ? '\u00A0' : '') : p === ' ' ? '\u00A0' : p}
          </span>
        ))}
      </span>
    </a>
  )

  return cloud ? <span className={'cwrap ' + className}>{link}</span> : link
}