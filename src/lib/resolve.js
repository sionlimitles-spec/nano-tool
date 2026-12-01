// Panggil endpoint /api/download. Jika gagal, coba lagi tiap 5 detik (maks 3 kali).
const MAX_TRIES = 3
const RETRY_MS = 5000

export async function resolveWithRetry(url, onRetry) {
  let lastError = 'Tidak diketahui'
  for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
    try {
      const res = await fetch('/api/download?url=' + encodeURIComponent(url))
      const data = await res.json()
      if (data.ok) return data
      lastError = data.error || 'Gagal'
      // Error dari validasi tidak perlu diulang.
      if (res.status === 400) throw new Error(lastError)
    } catch (err) {
      if (err.message && err.message === lastError) throw err
      lastError = err.message || 'Jaringan bermasalah'
    }
    if (attempt < MAX_TRIES) {
      onRetry?.(attempt, lastError)
      await new Promise((r) => setTimeout(r, RETRY_MS))
    }
  }
  throw new Error(lastError)
}
