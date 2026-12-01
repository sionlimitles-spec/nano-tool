import { useState } from 'react'
import { detectPlatform } from './lib/detect'
import { resolveMedia } from './lib/mockApi'

const PLATFORM_HINTS = ['TikTok', 'YouTube', 'Instagram', 'Spotify']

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

  return (
    <main className="min-h-screen px-5 py-10 flex items-start justify-center">
      <div className="w-full max-w-xl space-y-6">
        <header className="space-y-2">
          <p className="font-mono text-xs tracking-[0.3em] text-cyan-300/70 uppercase">Universal Downloader</p>
          <h1 className="neon-text text-5xl font-bold tracking-tight">Nano Tool</h1>
          <p className="text-slate-400 text-sm">
            Tempel link {PLATFORM_HINTS.join(', ')}. Platform dikenali otomatis.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 space-y-4">
          <label htmlFor="url" className="block text-sm text-slate-300">Link video atau audio</label>
          <input
            id="url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.tiktok.com/@user/video/..."
            autoComplete="off"
            className="w-full rounded-2xl bg-black/40 border border-white/10 px-4 py-3.5 font-mono text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none transition"
          />

          <div className="flex items-center justify-between min-h-6 text-xs font-mono">
            {platform && (
              <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.25)]">
                ● {platform.label} terdeteksi
              </span>
            )}
            {showInvalid && <span className="text-rose-400">Link belum dikenali</span>}
          </div>

          <button
            type="submit"
            disabled={!platform || status === 'loading'}
            className="neon-btn w-full rounded-2xl py-3.5 font-semibold text-slate-950"
          >
            {status === 'loading' ? 'Memproses…' : 'Ambil Media'}
          </button>

          {status === 'loading' && (
            <div className="relative h-px overflow-hidden rounded bg-white/10">
              <div className="scan-line absolute inset-0 w-1/2" />
            </div>
          )}
        </form>

        {status === 'error' && (
          <div className="glass rounded-2xl p-4 text-sm text-rose-300">Gagal: {error}</div>
        )}

        {status === 'done' && result && (
          <section className="glass rounded-3xl overflow-hidden">
            <img src={result.thumbnail} alt="Thumbnail" className="w-full aspect-video object-cover" />
            <div className="p-6 space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-100">{result.title}</h2>
                <p className="font-mono text-xs text-slate-400 mt-1">
                  {result.author} · {result.duration} · {result.quality}
                </p>
              </div>
              <a
                href={result.downloadUrl}
                onClick={(e) => e.preventDefault()}
                className="neon-btn block text-center rounded-2xl py-3.5 font-semibold text-slate-950"
              >
                Download HD
              </a>
              <p className="text-[11px] text-slate-500 text-center">Mode demo: ini hasil simulasi, belum mengunduh file asli.</p>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
