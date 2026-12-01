// Deteksi platform dari URL memakai regex.
const PATTERNS = [
  { id: 'tiktok', label: 'TikTok', re: /^https?:\/\/((www|vm|vt|m)\.)?tiktok\.com\/\S+/i },
  { id: 'youtube', label: 'YouTube', re: /^https?:\/\/((www|m|music)\.)?(youtube\.com\/(watch\?\S*v=|shorts\/|live\/)|youtu\.be\/)[\w-]{6,}\S*/i },
  { id: 'instagram', label: 'Instagram', re: /^https?:\/\/(www\.)?instagram\.com\/(p|reel|reels|tv|stories)\/[\w-]+\S*/i },
  { id: 'spotify', label: 'Spotify', re: /^https?:\/\/open\.spotify\.com\/(intl-\w+\/)?(track|album|playlist|episode|show)\/[\w]+\S*/i },
]

export function detectPlatform(raw) {
  const url = raw.trim()
  if (!url) return null
  const hit = PATTERNS.find((p) => p.re.test(url))
  return hit ? { id: hit.id, label: hit.label } : null
}
