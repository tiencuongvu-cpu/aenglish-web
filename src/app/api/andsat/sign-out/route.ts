/** Sign out from ADSAT's static pages (public/andsat/js/sync.js), which cannot call a server action. */
import { NextResponse } from "next/server";
import { endSession } from "@/lib/sign-out";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  // Only our own pages may end a session, never a form on another site.
  if (!["same-origin", null].includes(req.headers.get("sec-fetch-site"))) return NextResponse.json({ error: "Không hợp lệ" }, { status: 403 });
  await endSession();
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
