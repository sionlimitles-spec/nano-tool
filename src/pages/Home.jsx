import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ToolCard from '../components/ToolCard.jsx'
import { tools } from '../data/tools.js'
import { filterTools } from '../lib/filterTools.js'

const categories = [
  { id: 'all', label: 'Semua alat' },
  { id: 'downloader', label: 'Downloader' },
  { id: 'ai', label: 'AI tools' },
  { id: 'utilities', label: 'Utilitas' },
]

export default function Home() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [notice, setNotice] = useState(null)
  const closeButtonRef = useRef(null)
  const deferredQuery = useDeferredValue(query)
  const reduceMotion = useReducedMotion()
  const visibleTools = useMemo(
    () => filterTools(tools, deferredQuery, category),
    [deferredQuery, category],
  )

  useEffect(() => {
    if (!notice) return undefined
    const previousFocus = document.activeElement
    closeButtonRef.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setNotice(null)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [notice])

  return (
    <main className="home-shell" id="main-content">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Nano Tool, beranda">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name">nano<span>tool</span></span>
        </Link>
        <label className="search-box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>
          <span className="sr-only">Cari tool</span>
          <input
            type="search"
            name="tool-search"
            autoComplete="off"
            placeholder="Cari tool…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Hapus pencarian">×</button>}
        </label>
      </header>

      <section className="home-intro" aria-labelledby="home-title">
        <div className="intro-copy">
          <p className="eyebrow">Kumpulan alat digital</p>
          <h1 id="home-title">Cari tool.<br />Langsung kerjakan.</h1>
          <p className="intro-description">Kumpulan alat praktis untuk kebutuhan harian. Pilih yang kamu perlukan, sisanya menyusul.</p>
        </div>
        <div className="intro-note" aria-label="Satu tool tersedia saat ini">
          <span className="intro-note__orbit" aria-hidden="true"><i /><i /><i /></span>
          <strong>1 <span>aktif</span></strong>
          <small>dari 8 tool</small>
        </div>
      </section>

      <section className="catalog" aria-label="Katalog tool">
        <div className="catalog-heading">
          <div>
            <h2>Jelajahi tool</h2>
            <p>{visibleTools.length} tool {visibleTools.length === 1 ? 'ditemukan' : 'ditampilkan'}</p>
          </div>
          <div className="availability-note"><span className="status-dot" /> 1 tersedia sekarang</div>
        </div>

        <div className="category-list" role="group" aria-label="Filter kategori">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`category-chip ${category === item.id ? 'is-selected' : ''}`}
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
              {item.id === 'all' && <span>{tools.length}</span>}
            </button>
          ))}
        </div>

        {visibleTools.length ? (
          <div className="tool-grid" aria-live="polite">
            {visibleTools.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} onUnavailable={setNotice} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-state__mark" aria-hidden="true">⌕</span>
            <h3>Belum ketemu</h3>
            <p>Coba kata kunci atau kategori lain.</p>
            <button className="button button--soft" onClick={() => { setQuery(''); setCategory('all') }}>Lihat semua tool</button>
          </div>
        )}
      </section>

      <footer className="site-footer">
        <span>Nano Tool</span>
        <span>Alat kecil, urusan lebih ringkas.</span>
      </footer>

      <AnimatePresence>
        {notice && (
          <motion.div
            className="dialog-scrim"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setNotice(null) }}
          >
            <motion.section
              className="coming-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="coming-title"
              initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.99 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
            >
              <button ref={closeButtonRef} className="dialog-close" onClick={() => setNotice(null)} aria-label="Tutup">×</button>
              <div className="coming-dialog__symbol"><span className="status-dot" /></div>
              <p className="eyebrow">Sedang disiapkan</p>
              <h2 id="coming-title">{notice.title}</h2>
              <p>{notice.description} Tool ini belum aktif, jadi belum ada hasil palsu yang ditampilkan.</p>
              <button className="button button--primary" onClick={() => setNotice(null)}>Mengerti</button>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
