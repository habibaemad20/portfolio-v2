import { useState, useEffect, useRef } from 'react'
import Logo from './Logo'

const IDS = ['about', 'journey', 'skills', 'projects', 'certs', 'contact']
export default function Navbar({ t, theme, setTheme, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)
  const [pill, setPill] = useState({ left: 0, width: 0, show: false })
  const box = useRef(null)
  const refs = useRef({})

  useEffect(() => {
    const f = () => {
      const y = scrollY
      setScrolled(y > 30)
      const h = document.documentElement
      setProgress(y / Math.max(1, h.scrollHeight - h.clientHeight))
    }
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])

  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    IDS.forEach((id) => {
      const el = document.getElementById(id)
      el && o.observe(el)
    })
    return () => o.disconnect()
  }, [])

  useEffect(() => {
    const measure = () => {
      const el = refs.current[active]
      if (!el || !box.current) return setPill((p) => ({ ...p, show: false }))
      const b = box.current.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      setPill({ left: r.left - b.left, width: r.width, show: true })
    }
    measure()
    addEventListener('resize', measure)
    document.fonts && document.fonts.ready.then(measure)
    return () => removeEventListener('resize', measure)
  }, [active, lang])

  const bar = 'absolute inset-x-0 h-0.5 bg-fg rounded transition-all duration-300 '

  return (
    <>
      <div
        className="fixed top-0 inset-x-0 h-[3px] z-50 bg-gradient-to-r from-pri to-acc"
        style={{ transform: `scaleX(${progress})`, transformOrigin: lang === 'ar' ? 'right' : 'left' }}
      />
      <svg
        viewBox="0 0 34 24" aria-hidden="true" className="sp-plane"
        style={{
          [lang === 'ar' ? 'right' : 'left']: `calc((100% - 22px) * ${progress})`,
          scale: lang === 'ar' ? '-1 1' : '1 1',
          opacity: scrolled ? 1 : 0,
        }}
      >
        <path d="M0 3L34 12L0 21L8 12Z" fill="var(--pri)" />
        <path d="M8 12L34 12L0 21Z" fill="var(--acc)" />
      </svg>
      <header
      className="fixed inset-x-0 top-0 z-40 px-3"
      >
        <div
          className={
            'mx-auto mt-3 flex items-center justify-between gap-3 rounded-full px-3 transition-all duration-500 ' +
            (scrolled
              ? 'max-w-3xl py-2 border border-line glass shadow-xl'
              : 'max-w-6xl py-3 border border-transparent')
          }
        >
       <a href="#top" className="logo flex items-center gap-2.5" aria-label="Home">
  <Logo className="w-10 h-10" />
  <span className="font-semibold tracking-tight hidden sm:block">{t.name}</span>
</a>
          {/* روابط الديسكتوب + الفقاعة المنزلقة */}
          <nav ref={box} className="relative hidden md:flex items-center">
            <span
              className="absolute top-0 bottom-0 rounded-full transition-all duration-500"
              style={{
                left: pill.left,
                width: pill.width,
                opacity: pill.show ? 1 : 0,
                background: 'color-mix(in srgb, var(--pri) 14%, transparent)',
              }}
            />
            {IDS.map((id) => (
              <a
                key={id}
                ref={(el) => (refs.current[id] = el)}
                href={'#' + id}
                className={
                  'nav-link relative z-10 px-4 py-2 text-sm rounded-full ' +
                  (active === id ? 'text-fg font-semibold' : 'text-mut hover:text-fg')
                }
              >
                {t.nav[id]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* سويتش اللغة */}
            <div className="flex rounded-full border border-line p-0.5 text-xs font-bold">
              {['ar', 'en'].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={
                   'lang-b px-3 py-1.5 rounded-full transition ' +
                    (lang === l ? 'bg-pri text-bg' : 'text-mut hover:text-fg')
                  }
                >
                  {l === 'ar' ? 'ع' : 'EN'}
                </button>
              ))}
            </div>

         
            {/* زرار القايمة للموبايل */}
            <button
              onClick={() => setOpen(!open)}
              aria-label="menu"
              aria-expanded={open}
className="fx md:hidden relative w-10 h-10 rounded-full border border-line"            >
              <span className="absolute inset-x-3 top-0 bottom-0 m-auto h-4">
                <span className={bar + (open ? 'top-1/2 rotate-45' : 'top-0')} />
                <span className={bar + (open ? 'top-1/2 -rotate-45' : 'bottom-0')} />
              </span>
            </button>
          </div>
        </div>

        {/* قايمة الموبايل */}
        <div
          className={
            'md:hidden mx-auto max-w-3xl overflow-hidden transition-all duration-500 ' +
            (open ? 'max-h-96 mt-2 opacity-100' : 'max-h-0 opacity-0')
          }
        >
<div className="rounded-3xl border border-line glass-solid shadow-2xl p-2 flex flex-col">            {IDS.map((id) => (
              <a
                key={id}
                href={'#' + id}
                onClick={() => setOpen(false)}
className={'m-link px-5 py-3 rounded-2xl text-lg ' + (active === id ? 'text-pri font-bold' : 'text-fg')}              >
                {t.nav[id]}
              </a>
            ))}
          </div>
        </div>
      </header>
    </>
  )
}