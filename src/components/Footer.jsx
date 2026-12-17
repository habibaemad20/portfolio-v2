import Logo from './Logo'
import Btn from './Btn'
import { X } from '../extra'
import { links } from '../data'

const IDS = ['about', 'journey', 'skills', 'projects', 'certs', 'contact']

export default function Footer({ t, lang }) {
  const f = X[lang].footer
  const ar = lang === 'ar'
  const soc = [
    links.email && { n: 'Email', h: 'mailto:' + links.email },
    links.linkedin && { n: 'LinkedIn', h: links.linkedin },
    links.github && { n: 'GitHub', h: links.github },
    links.whatsapp && { n: 'WhatsApp', h: links.whatsapp },
  ].filter(Boolean)

  return (
    <footer className="foot2">
      <div className="max-w-5xl mx-auto px-5">
        {/* بانر الدعوة */}
        <div className="fcta">
          <div>
            <h3 className="display">{f.cta}</h3>
            <p>{f.ctaSub}</p>
          </div>
          <Btn href="#contact">{f.ctaBtn}</Btn>
        </div>

        {/* الأعمدة */}
        <div className="fgrid">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo className="w-10 h-10" />
              <b className="display text-lg text-fg">{t.name}</b>
            </div>
            <p className="ftag">{f.tag}</p>
            <p className="fabout">{f.about}</p>
          </div>

          <div>
            <p className="sg-t mb-3">{f.nav}</p>
            <ul className="flist">
              {IDS.map((id) => <li key={id}><a href={'#' + id}>{t.nav[id]}</a></li>)}
            </ul>
          </div>

          <div>
            <p className="sg-t mb-3">{f.contact}</p>
            <ul className="flist">
              {soc.map((s) => (
                <li key={s.n}><a href={s.h} target={s.h.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer">{s.n}</a></li>
              ))}
              <li><a href={t.hero.cvFile} download>{f.cv}</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* اسمك كبير باهت */}
      <div className="fmark display" aria-hidden="true">{ar ? t.name : t.name.toUpperCase()}</div>

      <div className="fbar">
        <div className="max-w-5xl mx-auto px-5 flex flex-col items-center gap-3 md:flex-row md:justify-between">
          <p>© 2026 {t.name} · {f.rights}</p>
          <p>{f.made}</p>
          <Btn href="#top" variant="ghost">{f.top}</Btn>
        </div>
      </div>
    </footer>
  )
}