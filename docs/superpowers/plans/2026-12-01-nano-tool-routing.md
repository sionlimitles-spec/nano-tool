# Nano Tool Routing & Home Implementation Plan

> For agentic workers: implement task-by-task; verify each task before marking complete.

**Goal:** Ubah Nano Tool menjadi katalog tool di `/` dan halaman downloader khusus di `/downloader`.

**Architecture:** React Router DOM mengelola deep link dan navigasi. Home memakai data katalog terpisah, filter kategori dan pencarian sisi klien; halaman downloader mempertahankan endpoint Vercel TikTok yang sudah ada dan menampilkan demo yang jelas untuk platform lain.

**Tech Stack:** React 19, Vite, Tailwind CSS 4, React Router DOM, Framer Motion, Vercel Functions.

**Spec:** Permintaan pengguna pada percakapan ini; token desain dicatat di `DESIGN.md`.

## Global Constraints
- Bahasa UI Indonesia.
- `/` adalah landing page katalog; klik card Universal Downloader menuju `/downloader`.
- Ada minimal 6 tool, Downloader urutan pertama, 2 kolom pada HP.
- Home memiliki search dan tab Semua Alat, Downloader, AI Tools, Utilitas.
- Downloader memiliki navigasi kembali, input link, dropdown platform, dan hasil API/demo yang jujur.
- Animasi Framer Motion menghormati reduced-motion.
- Build, push GitHub, dan deploy production Vercel setelah validasi.

## Review Focus
- URL tempel tanpa skema, spasi, atau karakter zero-width tetap normal.
- Deep link `/downloader` langsung dimuat pada Vercel, termasuk refresh.
- Link platform tidak didukung tidak memunculkan tombol unduh palsu.
- Search tanpa hasil dan kategori kosong menampilkan empty state.
- Kegagalan API TikTok retry dengan interval 5 detik, maksimal 3 percobaan.

---

### Task 1: Data katalog dan filter Home
**Files:** `src/data/tools.js`, `src/lib/filterTools.js`, `src/lib/filterTools.test.js`
**Interfaces:** `filterTools(tools, query, category) -> Tool[]`; `tools` berisi 8 item dan Downloader pertama.
- [ ] Tulis test filter kategori, pencarian case-insensitive, empty, urutan downloader.
- [ ] Jalankan `npm test` untuk pastikan test gagal sebelum implementasi.
- [ ] Implement data dan filter; jalankan test sampai lolos.

### Task 2: React Router dan Home
**Files:** `src/main.jsx`, `src/App.jsx`, `src/pages/Home.jsx`, `src/components/ToolCard.jsx`, `src/components/ToolIcon.jsx`, `src/index.css`, `index.html`, `DESIGN.md`.
**Interfaces:** Home menghubungkan ke `/downloader`; dummy tools memberi dialog “segera hadir”.
- [ ] Tambahkan BrowserRouter, transisi Motion, desain responsive, search dan tab.
- [ ] Pastikan Home langsung muncul di `/`, grid dua kolom mobile.

### Task 3: Downloader
**Files:** `src/pages/Downloader.jsx`, `src/lib/mockApi.js`, `src/lib/resolve.js`, `api/download.js`.
**Interfaces:** TikTok memakai endpoint real; YouTube/Instagram/Spotify diberi pratinjau demo eksplisit tanpa tombol unduh video.
- [ ] Tambah dropdown platform dan deteksi/prefill otomatis dari link.
- [ ] Retry TikTok maksimal 3 kali, 5 detik antarcoba; tidak retry validasi 400.
- [ ] Tampilkan hasil, progress, error, dan instruksi simpan di perangkat.

### Task 4: Verifikasi
- [ ] Jalankan `npm test`, `npm run lint`, `npm run build`.
- [ ] Jalankan scanner avoid-ai-design dan review file UI terhadap pedoman web.
- [ ] Uji endpoint TikTok produksi, response berisi videoUrl, dan unduh byte video non-trivial.

### Task 5: Rilis
- [ ] Commit dan push branch main (remote sudah eksplisit diberikan pengguna).
- [ ] Deploy production dengan Vercel CLI.
- [ ] Verifikasi deployment Ready dan deep route `/downloader`.
