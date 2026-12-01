import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { detectPlatform, normalizeUrl } from '../lib/detect.js'
import { resolveWithRetry } from '../lib/resolve.js'
import { resolveMedia } from '../lib/mockApi.js'

const platforms = [
  { id: 'tiktok', label: 'TikTok', hint: 'Unduh video asli' },
  { id: 'youtube', label: 'YouTube', hint: 'Pratinjau demo' },
  { id: 'instagram', label: 'Instagram', hint: 'Pratinjau demo' },
  { id: 'spotify', label: 'Spotify', hint: 'Pratinjau demo' },
]

export default function Downloader() {
  const [url, setUrl] = useState('')
  const [platform, setPlatform] = useState('tiktok')
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [retryInfo, setRetryInfo] = useState('')
  const requestCounter = useRef(0)
  const detected = detectPlatform(url)
  const selected = platforms.find((item) => item.id === platform)

  function handleUrlChange(value) {
    requestCounter.current += 1
    setUrl(value)
    const match = detectPlatform(value)
    if (match) setPlatform(match.id)
    if (status !== 'idle') {
      setStatus('idle')
      setResult(null)
      setError('')
      setRetryInfo('')
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const requestId = ++requestCounter.current
    const normalized = normalizeUrl(url)
    if (!normalized) return
    const match = detectPlatform(normalized)
    if (!match) {
      setStatus('error')
      setError('Tautan belum dikenali. Coba link TikTok, YouTube, Instagram, atau Spotify.')
      setResult(null)
      return
    }
    if (match.id !== platform) setPlatform(match.id)
    setStatus('loading')
    setResult(null)
    setError('')
    setRetryInfo('')
    try {
      let data
      if (match.id === 'tiktok') {
        data = await resolveWithRetry(normalized, (attempt, reason) => {
          if (requestId === requestCounter.current) {
            setRetryInfo(`Percobaan ${attempt + 1}/3 dalam 5 detik. ${reason}`)
          }
        })
        data = { ...data, isDemo: false }
      } else {
        data = { ...(await resolveMedia(normalized, match.id)), isDemo: true }
      }
      if (requestId !== requestCounter.current) return
      setResult(data)
      setStatus('done')
    } catch (requestError) {
      if (requestId !== requestCounter.current) return
      setError(requestError.message || 'Permintaan gagal. Coba lagi sebentar lagi.')
      setStatus('error')
    }
  }

  return (
    <main className="downloader-shell" id="main-content">
      <header className="downloader-header">
        <Link to="/" className="back-link">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7M8 12h12" /></svg>
          <span>Kembali</span>
        </Link>
        <Link className="brand brand--compact" to="/" aria-label="Nano Tool, beranda">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name">nano<span>tool</span></span>
        </Link>
      </header>

      <section className="downloader-intro">
        <div className="downloader-intro__mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v11m0 0 4-4m-4 4-4-4"/><path d="M5 16v3h14v-3"/></svg></div>
        <div>
          <p className="eyebrow">Downloader / tautan media</p>
          <h1>Universal Downloader</h1>
          <p>Tempel tautan, pilih platform, lalu proses.</p>
        </div>
      </section>

      <form className="download-panel glass-panel" onSubmit={handleSubmit}>
        <div className="form-row form-row--split">
          <div className="field-group">
            <label htmlFor="platform-select">Platform</label>
            <select
              id="platform-select"
              name="platform"
              value={platform}
              onChange={(event) => { requestCounter.current += 1; setPlatform(event.target.value); setResult(null); setStatus('idle'); setError(''); setRetryInfo('') }}
            >
              {platforms.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
            <span className="field-hint">{selected?.hint}</span>
          </div>
          <div className="platform-status">
            <span className={`status-dot ${platform === 'tiktok' ? 'status-dot--live' : 'status-dot--demo'}`} />
            <span>{platform === 'tiktok' ? 'Pengambilan video aktif' : 'Mode pratinjau demo'}</span>
          </div>
        </div>

        <div className="field-group field-group--link">
          <label htmlFor="media-url">Tautan media</label>
          <textarea
            id="media-url"
            name="media-url"
            rows={3}
            value={url}
            onChange={(event) => handleUrlChange(event.target.value)}
            placeholder="Tempel link di sini…"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            inputMode="url"
            spellCheck={false}
            aria-describedby="url-helper url-state"
          />
          <div className="field-hint-row" id="url-helper">
            <span>{detected ? `Terdeteksi: ${detected.label}` : 'Contoh: tiktok.com/@akun/video/…'}</span>
            <span>Tidak ada batas panjang tempelan</span>
          </div>
          <p id="url-state" className="form-message" aria-live="polite">
            {detected && detected.id !== platform ? `Tautan ini cocok dengan ${detected.label}; pilihan platform akan disesuaikan saat diproses.` : ''}
          </p>
        </div>

        <button className="button button--primary button--wide" type="submit" disabled={!url.trim() || status === 'loading'}>
          {status === 'loading' ? <><span className="button-spinner" aria-hidden="true" /> Memproses…</> : 'Ambil media'}
          {status !== 'loading' && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>}
        </button>
      </form>

      <div className="request-feedback" aria-live="polite" aria-atomic="true">
        {status === 'loading' && retryInfo && <p className="feedback feedback--retry">{retryInfo}</p>}
        {status === 'error' && <p className="feedback feedback--error">{error}</p>}
      </div>

      {status === 'done' && result && (
        <motion.section
          className="result-card glass-panel"
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }} aria-labelledby="result-title"
        >
          <div className="result-card__top">
            <h2 id="result-title">Hasil media</h2>
            <span className={`result-badge ${result.isDemo ? 'result-badge--demo' : 'result-badge--real'}`}>
              {result.isDemo ? 'Pratinjau demo' : 'Video tersedia'}
            </span>
          </div>
          {result.thumbnail && <img src={result.thumbnail} alt="Pratinjau thumbnail media" width="640" height="360" className="result-thumbnail" />}
          <div className="result-copy">
            <h3>{result.title}</h3>
            <p>{[result.author, result.duration, result.quality].filter(Boolean).join(', ')}</p>
          </div>
          {result.isDemo ? (
            <p className="demo-explainer">Ini hanya contoh hasil API, belum menghasilkan file media asli. Integrasi downloader untuk platform ini belum tersedia.</p>
          ) : (
            <>
              <a className="button button--primary button--wide" href={result.videoUrl} target="_blank" rel="noreferrer">
                Buka video untuk disimpan
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6m-.5-5.5L11 13"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>
              </a>
              <p className="download-note">Di ponsel, buka video lalu tekan lama untuk menyimpan. Tautan file berasal langsung dari TikTok.</p>
            </>
          )}
        </motion.section>
      )}

      <p className="downloader-footnote">Gunakan hanya untuk media yang kamu miliki atau boleh kamu simpan.</p>
    </main>
  )
}
