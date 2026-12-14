import { NextResponse } from "next/server";

/** Speed reports from SpeedReport.tsx: written to the server log only (Hostinger runtime log). Nothing is stored. */
export async function POST(req: Request) {
  const text = (await req.text()).slice(0, 8000);
  try {
    const data = JSON.parse(text) as { d?: unknown; r?: unknown[] };
    if (Array.isArray(data.r) && data.r.length) {
      const member = (req.headers.get("cookie") ?? "").includes("-auth-token");
      console.log(`[speed] ${JSON.stringify({ m: member, d: data.d, r: data.r.slice(0, 40) })}`);
    }
  } catch {
    // ignore bad reports
  }
  return new NextResponse(null, { status: 204 });
}
