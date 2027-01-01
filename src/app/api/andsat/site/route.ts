/** The admin's words and prices for ADSAT's public pages (/andsat is a static page, so it asks here). Nothing private. */
import { NextResponse } from "next/server";
import { getAdsat, priceOf, stillOn } from "@/lib/andsat/settings";

export const dynamic = "force-dynamic";

export async function GET() {
  const s = await getAdsat();
  return NextResponse.json({ news: s.news.text && stillOn(s.news.until) ? { text: s.news.text, link: s.news.link } : null, home: s.home, price: { S15: priceOf(s, "S15"), S16: priceOf(s, "S16") } }, { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=600" } });
}
