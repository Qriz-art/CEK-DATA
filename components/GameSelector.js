"use client";

// components/GameSelector.js
// Tab untuk memilih game. ML = Mobile Legends, FF = Free Fire.

const GAMES = [
  { id: "ml", label: "MOBILE LEGENDS", icon: "⚔️" },
  { id: "ff", label: "FREE FIRE", icon: "🔥" },
];

export default function GameSelector({ game, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {GAMES.map((item) => {
        const active = game === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={active}
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold tracking-wide transition sm:text-sm ${
              active
                ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:bg-brand-50"
            }`}
          >
            <span className="text-base sm:text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
