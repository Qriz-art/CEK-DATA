"use client";

// components/TelegramButton.js
// Tombol kirim ke Telegram + copy pesan + reset.
// Pengiriman dilakukan lewat /api/send-telegram (server), bukan langsung dari browser.

export default function TelegramButton({
  onSend,
  onCopy,
  onReset,
  sending,
  copied,
  status,
  disabled,
}) {
  return (
    <section className="card">
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          className="btn-primary w-full py-3 text-base sm:col-span-2"
          onClick={onSend}
          disabled={sending || disabled}
        >
          {sending ? (
            <>
              <span
                className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
              Mengirim...
            </>
          ) : (
            <>📨 KIRIM KE TELEGRAM</>
          )}
        </button>

        <button
          type="button"
          className="btn-ghost w-full py-3 text-base"
          onClick={onCopy}
          disabled={disabled}
        >
          {copied ? <>✅ Pesan berhasil disalin!</> : <>📋 COPY PESAN</>}
        </button>

        <button
          type="button"
          className="btn-ghost w-full py-3 text-base text-slate-600 hover:bg-slate-50"
          onClick={onReset}
          disabled={sending}
        >
          🔄 RESET
        </button>
      </div>

      <div aria-live="polite">
        {status?.text && (
          <p
            className={`mt-3 animate-fade-up rounded-xl px-3 py-2 text-sm ${
              status.type === "success"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {status.type === "success" ? "✅ " : "❌ "}
            {status.text}
          </p>
        )}
      </div>
    </section>
  );
}
