"use client";

// components/History.js
// Riwayat pengiriman. Disimpan di localStorage browser.

import { GAME_LABEL } from "@/lib/message";

export default function History({ history, onClear }) {
  return (
    <section className="card">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          📜 Riwayat Pengiriman
        </h2>
        {history.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
          >
            🗑️ Hapus Riwayat
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="rounded-xl bg-slate-50 px-3 py-4 text-center text-sm text-slate-500">
          Belum ada riwayat pengiriman.
        </p>
      ) : (
        <ul className="thin-scroll max-h-80 space-y-2 overflow-auto">
          {history.map((item, index) => (
            <li
              key={item.id ?? index}
              className="rounded-xl border border-slate-200 bg-white p-3 text-sm animate-fade-up"
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-medium text-slate-500">{item.datetime}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    item.status === "Terkirim"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {item.status === "Terkirim" ? "✅" : "❌"} {item.status}
                </span>
              </div>
              <p className="text-slate-800">
                🎮 {GAME_LABEL[item.game] || item.game}
              </p>
              <p className="text-slate-800">
                👤 {item.playerName} <span className="text-slate-400">({item.playerId})</span>
              </p>
              <p className="text-slate-800">💎 {item.reward}</p>
              <p className="text-slate-800">🌍 {item.triolandNick}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
