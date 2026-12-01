// Deteksi platform dari URL memakai regex.
const PATTERNS = [
  { id: 'tiktok', label: 'TikTok', re: /^https?:\/\/((www|vm|vt|m)\.)?tiktok\.com\/\S+/i },
  { id: 'youtube', label: 'YouTube', re: /^https?:\/\/((www|m|music)\.)?(youtube\.com\/(watch\?\S*v=|shorts\/|live\/)|youtu\.be\/)[\w-]{6,}\S*/i },
  { id: 'instagram', label: 'Instagram', re: /^https?:\/\/(www\.)?instagram\.com\/(p|reel|reels|tv|stories)\/[\w-]+\S*/i },
  { id: 'spotify', label: 'Spotify', re: /^https?:\/\/open\.spotify\.com\/(intl-\w+\/)?(track|album|playlist|episode|show)\/[\w]+\S*/i },
]

// Bersihkan spasi, baris baru, dan karakter tak terlihat dari hasil tempel.
export function cleanUrl(raw) {
  return String(raw)
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, '')
    .trim()
}

// Tambahkan https:// jika user menempel tanpa protokol.
export function normalizeUrl(raw) {
  const u = cleanUrl(raw)
  if (!u) return ''
  return /^https?:\/\//i.test(u) ? u : 'https://' + u.replace(/^\/+/, '')
}

export function detectPlatform(raw) {
  const url = normalizeUrl(raw)
  if (!url) return null
  const hit = PATTERNS.find((p) => p.re.test(url))
  return hit ? { id: hit.id, label: hit.label } : null
}
