// lib/nickname.js
// Helper untuk mengambil nickname dari API publik isan.eu.org.
// Semua request dijalankan di SERVER (API route), bukan di browser.

const BASE_URL = "https://api.isan.eu.org/nickname";

// Ambil nickname dari berbagai kemungkinan bentuk response.
// Kita TIDAK pernah membuat nickname palsu: kalau tidak ada, kembalikan null.
function extractName(data) {
  if (!data || typeof data !== "object") return null;

  // Beberapa API membungkus hasil di dalam "data"
  const sources = [data, data.data, data.result].filter(
    (item) => item && typeof item === "object"
  );

  for (const source of sources) {
    const name =
      source.name ??
      source.nickname ??
      source.username ??
      source.userName ??
      source.nick;
    if (typeof name === "string" && name.trim() !== "") {
      return name.trim();
    }
  }
  return null;
}

/**
 * Cek nickname pemain.
 * @param {"ml"|"ff"} game
 * @param {{ id: string, server?: string }} params
 * @returns {Promise<{ ok: boolean, status: number, name?: string, id?: string, server?: string, message?: string }>}
 */
export async function checkNickname(game, { id, server }) {
  const id_ = String(id ?? "").trim();

  if (!id_) {
    return { ok: false, status: 400, message: "ID Pemain wajib diisi." };
  }

  let url;
  if (game === "ml") {
    const server_ = String(server ?? "").trim();
    if (!server_) {
      return { ok: false, status: 400, message: "Server ID wajib diisi." };
    }
    url = `${BASE_URL}/ml?id=${encodeURIComponent(id_)}&server=${encodeURIComponent(server_)}`;
  } else if (game === "ff") {
    url = `${BASE_URL}/ff?id=${encodeURIComponent(id_)}`;
  } else {
    return { ok: false, status: 400, message: "Game tidak dikenali." };
  }

  let res;
  try {
    res = await fetch(url, {
      // Jangan cache supaya data selalu segar
      cache: "no-store",
      headers: { accept: "application/json" },
      // Batasi waktu tunggu agar UI tidak menggantung
      signal: AbortSignal.timeout(15000),
    });
  } catch (err) {
    // Network error / API down / timeout
    return {
      ok: false,
      status: 502,
      message: "Tidak dapat terhubung ke server nickname. Silakan coba lagi beberapa saat.",
    };
  }

  const CONNECTION_ERROR =
    "Tidak dapat terhubung ke server nickname. Silakan coba lagi beberapa saat.";
  const NOT_FOUND = "Pemain tidak ditemukan";

  // Baca body mentah dulu, supaya kita bisa membedakan JSON dari halaman error HTML.
  let raw = "";
  try {
    raw = await res.text();
  } catch (err) {
    return { ok: false, status: 502, message: CONNECTION_ERROR };
  }

  let data = null;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    data = null;
  }

  // API isan mengembalikan HTTP 500 + error Cloudflare "1101 Worker threw exception"
  // setiap kali ID/server yang dicari tidak menghasilkan akun.
  // Cloudflare menandai error ini sebagai retryable:false (mencoba ulang tidak akan berubah),
  // jadi kita perlakukan sebagai "pemain tidak ditemukan".
  const isWorkerException =
    data?.error_category === "worker" ||
    data?.error_code === 1101 ||
    data?.error_name === "worker_threw_exception";

  if (!res.ok) {
    if (isWorkerException) {
      return { ok: false, status: 404, message: NOT_FOUND };
    }

    // 502 / 503 / 504 = server upstream benar-benar tidak tersedia
    if (res.status >= 502 && res.status <= 504) {
      return { ok: false, status: 502, message: CONNECTION_ERROR };
    }

    // Body bukan JSON (misal halaman error HTML) -> anggap pemain tidak ada.
    if (!data) {
      return { ok: false, status: 404, message: NOT_FOUND };
    }

    return {
      ok: false,
      status: res.status === 404 ? 404 : 502,
      message: typeof data.message === "string" ? data.message : CONNECTION_ERROR,
    };
  }

  // HTTP 200 tapi body bukan JSON -> response tidak bisa dipercaya
  if (!data) {
    return { ok: false, status: 502, message: CONNECTION_ERROR };
  }

  // Response sukses tapi tanpa nickname => anggap gagal (jangan mengarang nama)
  const name = extractName(data);
  if (data.success === false || !name) {
    return { ok: false, status: 404, message: NOT_FOUND };
  }

  return {
    ok: true,
    status: 200,
    name,
    id: id_,
    server: game === "ml" ? String(server).trim() : undefined,
    game: data?.game,
  };
}
