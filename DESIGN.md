# Nano Tool — Design Contract

## Produk
Katalog utilitas mobile-first. Pengguna menemukan tool lewat pencarian/kategori, lalu membuka workflow khusus. Downloader adalah tool pertama dan satu-satunya yang ditandai tersedia saat ini.

## Arah visual
Permukaan seperti panel kaca pada meja kerja digital yang terang: latar biru-es sangat pucat, kartu putih translucent dengan blur terukur, garis batas halus, teks tinta gelap. Warna biru dipakai untuk navigasi/aksi; hijau-teal hanya untuk status berhasil; amber untuk demo/peringatan. Tidak ada ungu.

- Background: `#eef4fb`; surface: `rgba(255,255,255,.72)`; surface-strong `#fff`.
- Ink: `#132238`; muted `#53657b`; border `rgba(49,83,126,.14)`.
- Primary: `#2458d3`; secondary: `#4c83e8`; success `#087f72`; warning `#8a5c00`.
- Display face: Outfit; body face: Instrument Sans; system sans fallback.
- Glass: `backdrop-filter: blur(18px) saturate(135%)`, border hairline, bayangan tipis.
- Grid 2 kolom pada layar kecil, 3 kolom mulai tablet, 4 kolom lebar.
- Ikon custom SVG, bukan emoji. Downloader icon punya motif play/gelombang khas; tiap tool lain punya glyph spesifik.
- Motion hanya opacity/transform, 180–260 ms; hilangkan gerak untuk `prefers-reduced-motion`.

## Konsistensi lintas halaman
Header/logo, warna, tipografi, radius, batas, dan focus ring sama. Home fokus pada katalog dan filter. Downloader fokus pada satu alur, tombol kembali selalu terlihat. Halaman bukan tool aktif menyatakan status “Segera hadir”; tidak berpura-pura sudah berfungsi.

## Anti-default yang sengaja dihindari
Tidak memakai gradient text, icon emoji, satu hero terpusat di atas 3 kartu, label all-caps dekoratif, dekorasi nomor 01/02/03, dan panah teks tempelan pada semua CTA. Gunakan komposisi katalog padat dan hierarki editorial yang jelas.
