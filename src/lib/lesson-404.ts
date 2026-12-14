import { NextResponse, type NextRequest } from "next/server";

// Lesson addresses that don't exist (or aren't out yet) answer a real 404 for visitors. The pages
// themselves can't: the site-wide loading screen starts the reply (status 200) before the page knows.
// Live slugs are read once a minute; the database only lets visitors read lessons whose time has come.
const LESSON = /^\/library\/([^/]+)\/?$/;
const MAX = 1000;
let live: { at: number; slugs: Set<string> } | null = null;
async function liveSlugs(): Promise<Set<string> | null> {
  if (live && Date.now() - live.at < 60_000) return live.slugs;
  try {
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/posts?select=slug&published=eq.true&limit=${MAX}`;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    const res = await fetch(url, { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store", signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    const rows = (await res.json()) as { slug: string }[];
    // An empty or full list can't be trusted (a database change, or more lessons than one read returns).
    if (!Array.isArray(rows) || rows.length === 0 || rows.length >= MAX) return null;
    live = { at: Date.now(), slugs: new Set(rows.map((r) => r.slug)) };
    return live.slugs;
  } catch {
    return null; // can't tell: let the page decide
  }
}
/** A missing lesson: rewrite to an address that doesn't exist, so Next.js shows not-found with 404. */
export async function missingLesson(request: NextRequest, path: string) {
  const m = LESSON.exec(path);
  if (!m) return null;
  const slugs = await liveSlugs();
  if (!slugs) return null;
  let slug = m[1];
  try {
    slug = decodeURIComponent(slug);
  } catch {
    return null;
  }
  if (slugs.has(slug)) return null;
  return NextResponse.rewrite(new URL("/_lesson-not-found", request.url), { status: 404 });
}
