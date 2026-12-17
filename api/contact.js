export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ success: false })

  const { name, email, message, topic, service } = req.body || {}
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Missing fields' })
  }

  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: process.env.W3F_KEY,
        subject: `${topic} — ${name}`,
        from_name: 'Portfolio',
        name, email, message, topic, service,
      }),
    })
    const j = await r.json()
    return res.status(r.status).json(j)
  } catch {
    return res.status(500).json({ success: false, message: 'Server error' })
  }
}