import { useState, useEffect } from 'react'
import { T } from './i18n'
import Navbar from './components/Navbar'
import ThemeToggle from './components/ThemeToggle'
import Sky from './components/Sky'
import Hero from './components/Hero'
import About from './components/About'
import Journey from './components/Journey'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certs from './components/Certs'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CloudFollower from './components/CloudFollower'
import useMotion from './motion'
export default function App() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') || (navigator.language.startsWith('en') ? 'en' : 'ar')
    } catch {
      return 'ar'
    }
  })
  const t = T[lang]
  useMotion()
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  useEffect(() => {
    const d = document.documentElement
    d.lang = lang
    d.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang])

  return (
    <>
      <Sky theme={theme} />
      <CloudFollower />
      <div className="relative z-10">
        <Navbar t={t} theme={theme} setTheme={setTheme} lang={lang} setLang={setLang} />
        <ThemeToggle theme={theme} setTheme={setTheme} />
        <main>
          <Hero t={t} />
          <About t={t} />
         <Journey t={t} lang={lang} />
<Skills t={t} />
<Projects t={t} lang={lang} />
<Certs lang={lang} />
<Contact lang={lang} />
          {[].map((id) => (
            <section key={id} id={id} className="min-h-screen px-5 flex items-center justify-center">
              <h2 className="text-4xl font-bold text-pri">{t.nav[id]}</h2>
            </section>
          ))}
        </main>
        <Footer t={t} lang={lang} />
      </div>
    </>
  )
}