import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Downloader from './pages/Downloader.jsx'

function NotFound() {
  return (
    <main className="not-found" id="main-content">
      <p className="eyebrow">Halaman tidak ditemukan</p>
      <h1>Sepertinya kamu tersesat.</h1>
      <Link className="button button--primary" to="/">Kembali ke beranda</Link>
    </main>
  )
}

export default function App() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const transition = reduceMotion
    ? { initial: false, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -5 } }

  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten</a>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          className="route-stage"
          {...transition}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/downloader" element={<Downloader />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  )
}
