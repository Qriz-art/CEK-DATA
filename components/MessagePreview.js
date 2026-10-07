"use client";

// components/MessagePreview.js
// Preview pesan Telegram. Otomatis berubah setiap data di atas berubah.

export default function MessagePreview({ message }) {
  return (
    <section className="card">
      <h2 className="card-title">👀 Preview Pesan</h2>

      <pre className="thin-scroll max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
{message}
      </pre>
    </section>
  );
}
