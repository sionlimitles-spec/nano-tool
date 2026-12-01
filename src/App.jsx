import { useState } from 'react'
import { detectPlatform } from './lib/detect'
import { resolveMedia } from './lib/mockApi'

export default function App() {
  const [url, setUrl] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | done | error
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const platform = detectPlatform(url)
  const showInvalid = url.trim() !== '' && !platform

  async function handleSubmit(e) {
    e.preventDefault()
    if (!platform) return
    setStatus('loading')
    setResult(null)
    setError('')
    try {
      setResult(await resolveMedia(url.trim(), platform.id))
      setStatus('done')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  async function handleDownload() {
    const blob = await renderThumbnailPng(result.platform)
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `${result.fileName}.png`
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-lg px-5 py-12 space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-blue-700">Nano Tool</h1>
          <p className="mt-1 text-sm text-slate-600">Tempel link TikTok, YouTube, Instagram, atau Spotify.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-3">
          <label htmlFor="url" className="block text-sm font-medium text-slate-700">Link</label>
          <div className="flex gap-2">
            <input
              id="url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              autoComplete="off"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!platform || status === 'loading'}
              className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              {status === 'loading' ? 'Memproses…' : 'Ambil'}
            </button>
          </div>
          <p className="min-h-5 text-xs">
            {platform && <span className="text-blue-700">Terdeteksi: {platform.label}</span>}
            {showInvalid && <span className="text-red-600">Link belum dikenali</span>}
          </p>
        </form>

        {status === 'error' && <p className="text-sm text-red-600">Gagal: {error}</p>}

        {status === 'done' && result && (
          <section className="rounded-lg border border-slate-200 bg-white overflow-hidden">
            <img src={result.thumbnail} alt="" className="aspect-video w-full object-cover" />
            <div className="space-y-3 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">{result.title}</h2>
                <p className="text-xs text-slate-500">{result.author} · {result.duration} · {result.quality}</p>
              </div>
              <button
                onClick={handleDownload}
                className="w-full rounded-lg bg-blue-700 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Download HD
              </button>
              <p className="text-xs text-slate-500">
                Demo: file yang diunduh adalah gambar thumbnail, bukan video.
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

// Gambar thumbnail langsung di canvas (tanpa SVG/img), lalu simpan sebagai PNG.
function renderThumbnailPng(platform) {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas')
    canvas.width = 1280
    canvas.height = 720
    const ctx = canvas.getContext('2d')
    if (!ctx) return reject(new Error('Canvas tidak didukung'))
    const palette = {
      tiktok: ['#1d4ed8', '#0ea5e9'],
      youtube: ['#1d4ed8', '#38bdf8'],
      instagram: ['#3b82f6', '#60a5fa'],
      spotify: ['#1e40af', '#0284c7'],
    }
    const [a, b] = palette[platform] ?? palette.tiktok
    const grad = ctx.createLinearGradient(0, 0, 1280, 720)
    grad.addColorStop(0, a)
    grad.addColorStop(1, b)
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 1280, 720)
    ctx.fillStyle = 'rgba(255,255,255,0.18)'
    ctx.beginPath()
    ctx.arc(640, 360, 110, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(596, 300)
    ctx.lineTo(596, 420)
    ctx.lineTo(700, 360)
    ctx.closePath()
    ctx.fill()
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Gagal membuat PNG'))), 'image/png')
  })
}
