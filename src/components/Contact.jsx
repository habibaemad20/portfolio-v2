import { useState } from 'react'
import Reveal from './Reveal'
import { X } from '../extra'
import { links } from '../data'

const TOPICS_EN = ['Job opportunity', 'Collaboration', 'Question', 'Service request']
const SERVICE_TOPIC = 3
const SERVICES_EN = ['Portfolio / Website', 'React app / Dashboard', 'UI design / Redesign', 'Other']

// نصوص احتياطية: لو ناقصة من extra.js الصفحة ما تقعش، وتستخدم دي
const FALLBACK = {
  ar: {
    svcT: 'إيه الخدمة المطلوبة؟',
    services: ['بورتفوليو / موقع', 'تطبيق React / داشبورد', 'تصميم / إعادة تصميم UI', 'حاجة تانية'],
    open: 'افتح',
    reply: 'ممكن تبعتلي رسالة هنا أو على أي حساب من دول.',
  },
  en: {
    svcT: 'Which service do you need?',
    services: SERVICES_EN,
    open: 'Open',
    reply: 'You can message me here or on any of these profiles.',
  },
}


export default function Contact({ lang }) {
  const c = { ...FALLBACK[lang], ...X[lang].contact }
  const [st, setSt] = useState('idle')   // idle | sending | ok | err
  const [topic, setTopic] = useState(0)
  const [svc, setSvc] = useState(0)
  const [len, setLen] = useState(0)
  const [copied, setCopied] = useState(false)
  const [why, setWhy] = useState('')

  const items = [
    links.linkedin && { n: 'LinkedIn', h: links.linkedin },
    links.github && { n: 'GitHub', h: links.github },
    links.whatsapp && { n: 'WhatsApp', h: links.whatsapp },
  ].filter(Boolean)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

   async function submit(e) {
  e.preventDefault()
  const form = e.currentTarget
  const d = Object.fromEntries(new FormData(form))
  if (d.botcheck) return setSt('ok')

  setSt('sending')
  try {
    const r = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: d.name,
        email: d.email,
        message: d.message,
        topic: TOPICS_EN[topic],
        service: topic === SERVICE_TOPIC ? SERVICES_EN[svc] : undefined,
      }),
    })
    const j = await r.json().catch(() => ({}))
    if (j.success) { form.reset(); setLen(0); setWhy(''); setSt('ok') }
    else { setWhy(`HTTP ${r.status}: ${j.message || ''}`); setSt('err') }
  } catch (err) {
    setWhy('تعذّر الاتصال: ' + err.message)
    setSt('err')
  }
}
  return (
    <section id="contact" className="relative overflow-hidden py-14 md:py-16">
      <div className="relative max-w-5xl mx-auto px-5">
        <Reveal className="text-center mb-10">
          <p className="text-acc font-medium tracking-wide mb-2">{c.label}</p>
          <h2 className="display text-3xl md:text-4xl font-semibold text-fg">{c.title}</h2>
          <svg viewBox="0 0 120 10" className="mx-auto mt-3 w-20" aria-hidden="true">
            <path className="wl" pathLength="1" d="M2 6Q17 0 32 6T62 6T92 6T118 6" fill="none" stroke="var(--acc)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </Reveal>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-10 md:gap-12 items-start">
          <Reveal delay={100}>
            <p className="text-[0.95rem] leading-relaxed text-mut">{c.sub}</p>

            <div className="ccards">
              {links.email && (
                <div className="ccard">
                  <span className="ccard-k">Email</span>
                  <a className="cmail" href={'mailto:' + links.email}>{links.email}</a>
                  <button type="button" className="sk-pill" onClick={copy}>{copied ? c.copied : c.copy}</button>
                </div>
              )}
              {links.linkedin && (
                <div className="ccard">
                  <span className="ccard-k">LinkedIn</span>
                  <a className="cmail" href={links.linkedin} target="_blank" rel="noreferrer">
                    {links.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                  </a>
                  <a className="sk-pill" href={links.linkedin} target="_blank" rel="noreferrer">{c.open}</a>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <>
                <p className="sg-t mt-7 mb-3">{c.find}</p>
                <div className="clinks">
                  {items.map((i) => (
                    <a key={i.n} className="sk-pill" href={i.h} target="_blank" rel="noreferrer">{i.n}</a>
                  ))}
                </div>
              </>
            )}

            <p className="cnote">{c.reply}</p>
          </Reveal>

          <Reveal delay={160}>
            <div className="cform">
              {st === 'ok' ? (
                <div className="csent" role="status">
                  <svg viewBox="0 0 34 24" className="sent-plane" aria-hidden="true">
                    <path d="M0 3L34 12L0 21L8 12Z" fill="var(--pri)" />
                    <path d="M8 12L34 12L0 21Z" fill="var(--acc)" />
                  </svg>
                  <h3 className="display">{c.ok}</h3>
                  <p>{c.okSub}</p>
                  <button type="button" className="sk-pill" onClick={() => setSt('idle')}>{c.again}</button>
                </div>
              ) : (
                <form onSubmit={submit} className="grid gap-3.5">
                  <div>
                    <p className="cl-t">{c.topicT}</p>
                    <div className="tchips" role="radiogroup" aria-label={c.topicT}>
                      {c.topics.map((x, k) => (
                        <button key={k} type="button" role="radio" aria-checked={topic === k} className={'tchip' + (topic === k ? ' on' : '')} onClick={() => setTopic(k)}>
                          {x}
                        </button>
                      ))}
                    </div>
                  </div>

                  {topic === SERVICE_TOPIC && (
                    <div className="svc-pick">
                      <p className="cl-t">{c.svcT}</p>
                      <div className="tchips" role="radiogroup" aria-label={c.svcT}>
                        {c.services.map((x, k) => (
                          <button key={k} type="button" role="radio" aria-checked={svc === k} className={'tchip' + (svc === k ? ' on' : '')} style={{ '--k': k }} onClick={() => setSvc(k)}>
                            {x}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="ff">
                    <input id="cf-name" className="cin" name="name" placeholder=" " required maxLength={80} />
                    <label htmlFor="cf-name">{c.name}</label>
                  </div>
                  <div className="ff">
                    <input id="cf-email" className="cin" name="email" type="email" placeholder=" " required maxLength={120} />
                    <label htmlFor="cf-email">{c.email}</label>
                  </div>
                  <div className="ff">
                    <textarea id="cf-msg" className="cin" name="message" placeholder=" " required minLength={10} maxLength={2000} rows={5} onChange={(e) => setLen(e.target.value.length)} />
                    <label htmlFor="cf-msg">{c.msg}</label>
                    <span className="ccount">{len}/2000</span>
                  </div>

                  <input className="hp" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                  <button type="submit" className="cbtn solid" disabled={st === 'sending'}>
                    <span className="liquid" /><span>{st === 'sending' ? c.sending : c.send}</span>
                  </button>

                  {st === 'err' && (
                    <p role="alert" className="cmsg err">
                      {c.err}{' '}
                      <br /><small style={{ direction: 'ltr', display: 'inline-block' }}>{why}</small>
                      {links.email && <>{c.errMail} <a href={'mailto:' + links.email}>{links.email}</a></>}
                    </p>
                  )}
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}