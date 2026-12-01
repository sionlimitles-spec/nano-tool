const shapes = {
  download: <><path d="M12 3v11m0 0 4-4m-4 4-4-4"/><path d="M5 16v3h14v-3"/><path d="M4 7.5A8.5 8.5 0 0 1 18.8 4"/></>,
  game: <><path d="M7 8h10a4 4 0 0 1 3.8 5l-.7 2.4a2 2 0 0 1-3.4.8L15 14H9l-1.7 2.2a2 2 0 0 1-3.4-.8L3.2 13A4 4 0 0 1 7 8Z"/><path d="M8 10v4m-2-2h4m6-1h.01M18 13h.01"/></>,
  image: <><rect x="3.5" y="4" width="17" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 3 2 3-4 5 5"/></>,
  spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></>,
  qr: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zm4 0h2v2h-2zm-4 4h2v2h-2zm4 2v-2h2"/></>,
  compress: <><path d="M8 3H4v4m12-4h4v4M4 17v4h4m12-4v4h-4"/><path d="m9 9-5-5m11 11 5 5m-11-5-5 5m11-11 5-5"/></>,
  audio: <><path d="M12 3v12.5a3.5 3.5 0 1 1-2-3.16"/><path d="M12 4c2.5 2 4.5 2 7 2v7a3.5 3.5 0 1 1-2-3.16"/></>,
  pdf: <><path d="M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V3.5Z"/><path d="M14 3.5V8h4M8.5 15h7m-7 3h5"/><path d="M9 11.5h2a1.5 1.5 0 0 1 0 3H9v-3Z"/></>,
}

export default function ToolIcon({ name }) {
  return (
    <svg className={`tool-glyph tool-glyph--${name}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[name] ?? shapes.spark}
    </svg>
  )
}
