// lib/telegram.js
// Helper untuk mengirim pesan ke Telegram lewat Bot API.
// File ini HANYA dipakai di server (API route), jadi token tetap aman.

const TELEGRAM_API = "https://api.telegram.org";

/**
 * Ubah teks biasa menjadi HTML yang aman untuk parse_mode=HTML.
 */
export function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Kirim pesan ke Telegram.
 * @param {string} text Pesan yang sudah siap dikirim.
 * @returns {Promise<{ ok: boolean, status: number, message?: string }>}
 */
export async function sendTelegramMessage(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return {
      ok: false,
      status: 500,
      message:
        "Konfigurasi Telegram belum lengkap. Isi TELEGRAM_BOT_TOKEN dan TELEGRAM_CHAT_ID di file .env.local.",
    };
  }

  if (!text || !String(text).trim()) {
    return { ok: false, status: 400, message: "Pesan kosong, tidak ada yang dikirim." };
  }

  let res;
  try {
    res = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        chat_id: chatId,
        text: String(text),
        parse_mode: "HTML",
        disable_web_page_preview: false,
      }),
    });
  } catch (err) {
    return {
      ok: false,
      status: 502,
      message: "Tidak dapat terhubung ke Telegram. Periksa koneksi internet lalu coba lagi.",
    };
  }

  let data = null;
  try {
    data = await res.json();
  } catch (err) {
    data = null;
  }

  if (!res.ok || !data?.ok) {
    const desc = data?.description;
    let message = desc || "Gagal mengirim pesan ke Telegram.";

    // Terjemahkan error umum Telegram jadi lebih mudah dipahami
    if (desc && /chat not found/i.test(desc)) {
      message =
        "Chat ID tidak ditemukan. Pastikan Anda sudah pernah mengirim pesan /start ke bot, dan TELEGRAM_CHAT_ID sudah benar.";
    } else if (desc && /unauthorized/i.test(desc)) {
      message = "Bot token tidak valid. Periksa kembali TELEGRAM_BOT_TOKEN.";
    } else if (desc && /bot was blocked/i.test(desc)) {
      message = "Bot diblokir oleh pengguna. Buka chat bot di Telegram lalu tekan Start.";
    }

    return { ok: false, status: res.status || 502, message };
  }

  return { ok: true, status: 200, message: "Pesan berhasil dikirim ke Telegram!" };
}
