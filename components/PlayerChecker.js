"use client";

// components/PlayerChecker.js
// Form cek nickname pemain. Server ID hanya muncul untuk Mobile Legends.

export default function PlayerChecker({
  game,
  playerId,
  onPlayerIdChange,
  serverId,
  onServerIdChange,
  onCheck,
  loading,
  error,
  player,
}) {
  const isMl = game === "ml";

  return (
    <section className="card">
      <h2 className="card-title">
        {isMl ? "⚔️ Cek Mobile Legends" : "🔥 Cek Free Fire"}
      </h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onCheck();
        }}
        className="space-y-3"
      >
        <div className={isMl ? "grid gap-3 sm:grid-cols-2" : ""}>
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">
              ID Pemain
            </span>
            <input
              className="input"
              inputMode="numeric"
              placeholder={isMl ? "1114917746" : "225009777"}
              value={playerId}
              onChange={(e) => onPlayerIdChange(e.target.value)}
            />
          </label>

          {isMl && (
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">
                Server ID
              </span>
              <input
                className="input"
                inputMode="numeric"
                placeholder="13486"
                value={serverId}
                onChange={(e) => onServerIdChange(e.target.value)}
              />
            </label>
          )}
        </div>

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? (
            <>
              <Spinner />
              Mencari nickname...
            </>
          ) : (
            <>🔍 CEK NICKNAME</>
          )}
        </button>
      </form>

      {/* Status: loading / error / hasil */}
      <div aria-live="polite">
        {loading && (
          <p className="mt-4 animate-fade-up rounded-xl bg-brand-50 px-3 py-2 text-sm text-brand-700">
            🔄 Mencari nickname...
          </p>
        )}

        {!loading && error && (
          <p className="mt-4 animate-fade-up rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            ❌ {error}
          </p>
        )}

        {!loading && player && (
          <div className="mt-4 animate-pop-in rounded-xl border border-emerald-200 bg-emerald-50 p-3">
            <p className="text-sm font-semibold text-emerald-700">
              ✅ Pemain ditemukan
            </p>
            <dl className="mt-2 space-y-1 text-sm text-slate-700">
              <div className="flex gap-2">
                <dt>👤 Nickname:</dt>
                <dd className="font-semibold text-slate-900">{player.name}</dd>
              </div>
              <div className="flex gap-2">
                <dt>🆔 ID:</dt>
                <dd className="font-medium">{player.id}</dd>
              </div>
              {player.server && (
                <div className="flex gap-2">
                  <dt>🌐 Server:</dt>
                  <dd className="font-medium">{player.server}</dd>
                </div>
              )}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}

function Spinner() {
  return (
    <span
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
      aria-hidden="true"
    />
  );
}
