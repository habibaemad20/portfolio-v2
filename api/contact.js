export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ success: false })

  const { name, email, message, topic, service } = req.body || {}
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Missing fields' })
  }
  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({ success: false, message: 'RESEND_API_KEY is missing on server' })
  }

  const text = [
    `Topic: ${topic}`,
    service ? `Service: ${service}` : null,
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    message,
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
        reply_to: email,
        subject: `${topic} — ${name}`,
        text,
      }),
    })
    const j = await r.json().catch(() => ({}))
    return res.status(r.ok ? 200 : r.status).json({
      success: r.ok,
      message: j.message || '',
    })
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Fetch failed: ' + err.message })
  }
}