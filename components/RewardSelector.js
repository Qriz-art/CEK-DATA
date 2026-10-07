"use client";

// components/RewardSelector.js
// Pilihan hadiah berbentuk kartu. Hanya satu hadiah yang bisa dipilih.

export const REWARDS = {
  ml: ["5 DM", "10 DM", "28 DM", "110 DM / WDP"],
  ff: ["10 DM", "20 DM", "55 DM", "200 DM"],
};

export default function RewardSelector({ game, value, onChange }) {
  const rewards = REWARDS[game] || [];

  return (
    <section className="card">
      <h2 className="card-title">💎 Pilih Hadiah</h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {rewards.map((reward) => {
          const active = value === reward;
          return (
            <button
              key={reward}
              type="button"
              onClick={() => onChange(reward)}
              aria-pressed={active}
              className={`flex min-h-[76px] flex-col items-center justify-center gap-1 rounded-xl border px-2 py-3 text-center text-sm font-semibold transition active:scale-[0.98] ${
                active
                  ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50"
              }`}
            >
              <span className="text-lg">💎</span>
              <span>{reward}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
