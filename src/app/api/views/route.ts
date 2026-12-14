/**
 * Lesson views (migration 010). ViewBeacon on a live lesson page sends {slug} once per browser, per
 * lesson, per Vietnam day. We check the lesson is really live, note whether the visitor is a signed-in
 * member, and add one to post_views with count_post_view() (service role only). No name, no IP address
 * and no cookie value is stored: only the lesson, the day and two numbers.
 */
import { after, NextResponse } from "next/server";
import { getSessionProfile, isMember } from "@/lib/auth";
import { publishedPosts } from "@/lib/content/cache";
import { DEMO, DEMO_COOKIE } from "@/lib/demo/mode";
import { vnToday } from "@/lib/schedule";
import { createAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const BOT = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|prerender|facebookexternalhit|embedly|whatsapp|telegram|zalo|curl|wget|python|node-fetch/i;
const skip = () => new NextResponse(null, { status: 204 });

/** A login cookie is there (so it is worth one look at who it is). Visitors cost no database call. */
function hasLogin(req: Request) {
  const cookie = req.headers.get("cookie") ?? "";
  return DEMO ? cookie.includes(`${DEMO_COOKIE}=`) : /(?:^|;\s*)sb-[^=]*auth-token/.test(cookie);
}

export async function POST(req: Request) {
  const ua = req.headers.get("user-agent") ?? "";
  const purpose = `${req.headers.get("purpose") ?? ""} ${req.headers.get("sec-purpose") ?? ""}`;
  if (!ua || BOT.test(ua) || /prefetch|prerender/i.test(purpose)) return skip();

  let slug = "";
  try {
    slug = String(((await req.json()) as { slug?: unknown }).slug ?? "");
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  if (!slug || slug.length > 200) return NextResponse.json({ error: "Bad request." }, { status: 400 });
  // Only live lessons count (not drafts, scheduled lessons or made-up addresses). Read from the shared cache.
  const post = (await publishedPosts()).find((p) => p.slug === slug);
  if (!post) return NextResponse.json({ error: "Lesson not found." }, { status: 404 });

  const day = vnToday();
  const signedIn = hasLogin(req);
  // Answer at once; the member check and the count happen after the reply has gone.
  after(async () => {
    try {
      const member = signedIn ? isMember((await getSessionProfile()).profile) : false;
      const { error } = await createAdminClient().rpc("count_post_view", { p_slug: post.slug, p_day: day, p_member: member });
      if (error) console.error("Lesson view:", error.message);
    } catch (e) {
      console.error("Lesson view:", (e as Error).message);
    }
  });
  return NextResponse.json({ ok: true }, { status: 202 });
}
