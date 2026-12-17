export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ success: false })

  const { name, email, message, topic, service, botcheck } = req.body || {}
  if (botcheck) return res.status(200).json({ success: true })

  const clean = (s, max) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)
  const safeName = clean(name, 80)
  const safeEmail = clean(email, 120)
  const safeTopic = clean(topic, 60)
  const safeService = clean(service, 60)
  const safeMessage = String(message ?? '').trim().slice(0, 2000)

  if (!safeName || !/^\S+@\S+\.\S+$/.test(safeEmail) || safeMessage.length < 10) {
    return res.status(400).json({ success: false, message: 'Invalid fields' })
  }
  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({ success: false, message: 'Server not configured' })
  }

  const text = [
    `Topic: ${safeTopic}`,
    safeService ? `Service: ${safeService}` : null,
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    '',
    safeMessage,
  ].filter(Boolean).join('\n')

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio <onboarding@resend.dev>',
        to: ['habibaemad238@gmail.com'],
        reply_to: safeEmail,
        subject: `${safeTopic} — ${safeName}`,
        text,
      }),
    })
    const j = await r.json().catch(() => ({}))
    return res.status(r.ok ? 200 : r.status).json({
      success: r.ok,
      message: r.ok ? '' : (j.message || 'Failed to send'),
    })
  } catch {
    return res.status(500).json({ success: false, message: 'Server error' })
  }
}