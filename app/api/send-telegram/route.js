// app/api/send-telegram/route.js
// Endpoint server untuk mengirim pesan ke Telegram.
// Token bot HANYA dibaca di server (process.env), tidak pernah dikirim ke browser.

import { NextResponse } from "next/server";
import { sendTelegramMessage, escapeHtml } from "@/lib/telegram";

export async function POST(request) {
  let body = null;
  try {
    body = await request.json();
  } catch (err) {
    return NextResponse.json(
      { ok: false, message: "Format request tidak valid." },
      { status: 400 }
    );
  }

  // Frontend mengirim pesan preview Apa Adanya.
  // Kita escape karakter HTML agar aman untuk parse_mode=HTML.
  const text = typeof body?.text === "string" ? body.text : "";

  if (!text.trim()) {
    return NextResponse.json(
      { ok: false, message: "Pesan kosong, tidak ada yang dikirim." },
      { status: 400 }
    );
  }

  // Escape setiap baris, lalu pertahankan baris baru.
  const safeText = escapeHtml(text);

  const result = await sendTelegramMessage(safeText);

  return NextResponse.json(result, { status: result.ok ? 200 : result.status });
}
