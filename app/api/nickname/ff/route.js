// app/api/nickname/ff/route.js
// Endpoint server untuk cek nickname Free Fire.
// Contoh: /api/nickname/ff?id=225009777

import { NextResponse } from "next/server";
import { checkNickname } from "@/lib/nickname";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  const result = await checkNickname("ff", { id });

  return NextResponse.json(result, { status: result.status });
}
