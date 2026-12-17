import { LEARN, LEARN_SKILLS } from "@/lib/ielts-learn";
import type { MetadataRoute } from "next";
import { publishedPosts } from "@/lib/content/cache";
import { coursePath, LEVELS, levelItems } from "@/lib/course/online";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aenglish.online";

// 10 minutes, so a scheduled lesson is listed soon after its time (publishedPosts() hides it before).
export const revalidate = 600;

/** Tells Google which public pages exist (served at /sitemap.xml). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/library", "/courses", "/course", "/level-test", "/play", "/word-game", "/ielts", "/books", "/points", "/writing", "/writing/guide", "/speaking", "/speaking/guide", "/tests", "/downloads", "/hall-of-fame", "/about", "/contact", "/trial", "/join", "/teach", "/privacy", "/terms"];
  const posts = await publishedPosts();
  return [
    ...pages.map((p) => ({ url: `${BASE}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...LEARN_SKILLS.flatMap((sk) => [`/ielts/learn/${sk}`, ...LEARN[sk].map((l) => `/ielts/learn/${sk}/${l.slug}`)]).map((p) => ({ url: `${BASE}${p}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...LEVELS.map((l) => ({ url: `${BASE}/course/${l.toLowerCase()}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...LEVELS.flatMap((l) => levelItems(l).filter((i) => i.ready)).map((i) => ({ url: `${BASE}${coursePath(i.code)}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...(posts ?? []).map((p) => ({ url: `${BASE}/library/${p.slug}`, lastModified: p.published_at ?? undefined, priority: 0.6 })),
  ];
}
