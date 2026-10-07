// app/api/nickname/ml/route.js
// Endpoint server untuk cek nickname Mobile Legends.
// Contoh: /api/nickname/ml?id=1114917746&server=13486

import { NextResponse } from "next/server";
import { checkNickname } from "@/lib/nickname";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const server = searchParams.get("server");

  const result = await checkNickname("ml", { id, server });

  return NextResponse.json(result, { status: result.status });
}
