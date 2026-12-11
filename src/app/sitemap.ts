import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";
import { ALL_PROMPTS } from "@/lib/writing";
import { ALL_SETS } from "@/lib/speaking";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aenglish.online";

/** Tells Google which public pages exist (served at /sitemap.xml). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/library", "/courses", "/level-test", "/writing", "/writing/guide", "/speaking", "/speaking/guide", "/speaking/mock", "/play", "/hall-of-fame", "/about", "/contact", "/join", "/teach", "/privacy", "/terms"];
  const supabase = await createClient();
  const { data: posts } = await supabase.from("posts").select("slug, published_at").eq("published", true);
  return [
    ...pages.map((p) => ({ url: `${BASE}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...ALL_PROMPTS.map((p) => ({ url: `${BASE}/writing/${p.id}`, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...ALL_SETS.map((s) => ({ url: `${BASE}/speaking/${s.id}`, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...(posts ?? []).map((p) => ({ url: `${BASE}/library/${p.slug}`, lastModified: p.published_at ?? undefined, priority: 0.6 })),
  ];
}
