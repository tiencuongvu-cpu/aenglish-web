import type { MetadataRoute } from "next";
import { publishedPosts } from "@/lib/content/cache";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aenglish.online";

// 10 minutes, so a scheduled lesson is listed soon after its time (publishedPosts() hides it before).
export const revalidate = 600;

/** Tells Google which public pages exist (served at /sitemap.xml). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/library", "/courses", "/level-test", "/play", "/word-game", "/writing", "/writing/guide", "/speaking", "/speaking/guide", "/downloads", "/hall-of-fame", "/about", "/contact", "/trial", "/join", "/teach", "/privacy", "/terms"];
  const posts = await publishedPosts();
  return [
    ...pages.map((p) => ({ url: `${BASE}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...(posts ?? []).map((p) => ({ url: `${BASE}/library/${p.slug}`, lastModified: p.published_at ?? undefined, priority: 0.6 })),
  ];
}
