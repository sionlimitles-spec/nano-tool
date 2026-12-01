// Serverless function: ambil info video TikTok lewat tikwm (gratis, tanpa key).
// Platform lain belum punya jalur gratis yang andal, jadi dikembalikan sebagai error jelas.
const TIKTOK_RE = /^https?:\/\/((www|vm|vt|m)\.)?tiktok\.com\/\S+/i

export default async function handler(req, res) {
  const url = (req.query?.url || '').toString().trim()
  if (!TIKTOK_RE.test(url)) {
    return res.status(400).json({ ok: false, error: 'Saat ini hanya link TikTok yang didukung.' })
  }
  try {
    const r = await fetch('https://www.tikwm.com/api/?url=' + encodeURIComponent(url), {
      headers: { 'User-Agent': 'Mozilla/5.0' },
    })
    const j = await r.json()
    if (j.code !== 0 || !j.data) {
      return res.status(502).json({ ok: false, error: j.msg || 'Upstream menolak permintaan' })
    }
    const d = j.data
    const videoUrl = d.hdplay || d.play || d.wmplay
    if (!videoUrl) return res.status(502).json({ ok: false, error: 'Video tidak punya tautan unduh' })
    return res.status(200).json({
      ok: true,
      platform: 'tiktok',
      title: d.title || 'Video TikTok',
      author: d.author?.unique_id ? '@' + d.author.unique_id : '',
      duration: d.duration ? d.duration + ' dtk' : '',
      quality: d.hdplay ? 'HD' : 'SD',
      thumbnail: d.cover || d.origin_cover || '',
      videoUrl,
      fileName: 'tiktok-' + (d.id || Date.now()),
    })
  } catch (err) {
    return res.status(502).json({ ok: false, error: 'Gagal menghubungi layanan: ' + err.message })
  }
}
