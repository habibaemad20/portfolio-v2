export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ success: false })

  const { name, email, message, topic, service } = req.body || {}
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Missing fields' })
  }

  if (!process.env.W3F_KEY) {
    return res.status(500).json({ success: false, message: 'W3F_KEY is missing on server' })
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
    const text = await r.text()
    let j
    try { j = JSON.parse(text) } catch { j = { success: false, message: text.slice(0, 150) } }
    return res.status(r.ok ? 200 : r.status).json(j)
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Fetch failed: ' + err.message })
  }
}