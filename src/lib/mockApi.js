// Mock API: mensimulasikan proses resolve link dengan delay acak.
const COLORS = {
  tiktok: ['#1d4ed8', '#0ea5e9'],
  youtube: ['#1d4ed8', '#38bdf8'],
  instagram: ['#3b82f6', '#60a5fa'],
  spotify: ['#1e40af', '#0284c7'],
}

function thumbnailFor(platform) {
  const [a, b] = COLORS[platform] ?? COLORS.tiktok
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}" stop-opacity="0.85"/>
      <stop offset="1" stop-color="${b}" stop-opacity="0.85"/></linearGradient></defs>
    <rect width="640" height="360" fill="#0b0d1a"/>
    <rect width="640" height="360" fill="url(#g)" opacity="0.55"/>
    <circle cx="320" cy="180" r="58" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.5)" stroke-width="2"/>
    <polygon points="306,150 306,210 352,180" fill="#fff"/>
  </svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}

export function resolveMedia(url, platform) {
  const delay = 1400 + Math.random() * 1000
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!url) return reject(new Error('URL kosong'))
      const id = Math.random().toString(36).slice(2, 8).toUpperCase()
      resolve({
        platform,
        title: `Media #${id} dari ${platform.charAt(0).toUpperCase() + platform.slice(1)}`,
        author: '@mock.creator',
        duration: '00:42',
        thumbnail: thumbnailFor(platform),
        fileName: `nano-tool-${platform}-${id}`,
        downloadUrl: '',
        quality: '1080p HD',
      })
    }, delay)
  })
}
