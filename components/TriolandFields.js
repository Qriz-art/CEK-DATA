"use client";

// components/TriolandFields.js
// Nickname Trioland diisi MANUAL (tidak pakai API) + link game yang bisa diganti.

export const DEFAULT_GAME_LINK = "https://contoh-link-game.com";

export default function TriolandFields({
  triolandNick,
  onTriolandNickChange,
  gameLink,
  onGameLinkChange,
}) {
  return (
    <section className="card">
      <h2 className="card-title">🌍 Data Trioland</h2>

      <div className="space-y-3">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">
            🌍 Nickname Trioland
          </span>
          <input
            className="input"
            placeholder="RizkiGaming"
            value={triolandNick}
            onChange={(e) => onTriolandNickChange(e.target.value)}
          />
          <span className="mt-1 block text-xs text-slate-500">
            Diisi manual, tidak diambil dari API.
          </span>
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">
            🔗 Link Game Trioland
          </span>
          <input
            className="input"
            type="url"
            placeholder={DEFAULT_GAME_LINK}
            value={gameLink}
            onChange={(e) => onGameLinkChange(e.target.value)}
          />
          <span className="mt-1 block text-xs text-slate-500">
            Bisa Anda ganti kapan saja. Tersimpan selama halaman dibuka.
          </span>
        </label>
      </div>
    </section>
  );
}
