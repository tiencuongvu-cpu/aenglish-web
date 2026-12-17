/**
 * Shared, cached copies of public data, so a page view doesn't have to wait for Supabase
 * (in Singapore) every time. Admin actions call refreshSite(), which clears these at once;
 * otherwise they refresh by themselves after a few minutes.
 */
import { unstable_cache } from "next/cache";
import { DEMO } from "@/lib/demo/mode";
import type { Post } from "@/lib/posts";
import { createPublicClient } from "@/lib/supabase/public";
import { isLive } from "@/lib/schedule";

export const POSTS_TAG = "posts";
export const SETTINGS_TAG = "settings";
export const PIG_TAG = "pig-board";

/** Demo mode keeps edits in memory, so it always reads live. */
export function cached<A extends unknown[], R>(fn: (...a: A) => Promise<R>, key: string, tags: string[], revalidate: number) {
  return DEMO ? fn : unstable_cache(fn, [key], { tags, revalidate });
}

/**
 * Every published post, newest first, INCLUDING scheduled ones (published_at in the future).
 * Never show this list to visitors: use publishedPosts(), which drops scheduled posts at read time,
 * so a scheduled lesson appears by itself once its time comes, even from this cached copy.
 * Throws on a database error so a failure is never cached.
 */
export const getPublishedPosts = cached(
  async (): Promise<Post[]> => {
    const { data, error } = await createPublicClient()
      .from("posts")
      .select("id, kind, title, slug, excerpt, body, level, published, published_at, created_at, tags")
      .eq("published", true)
      .order("published_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data as Post[]) ?? [];
  },
  "published-posts-v2",
  [POSTS_TAG],
  600,
);

/** Live posts (published and their time has come), or an empty list if the database can't be reached. */
export async function publishedPosts(): Promise<Post[]> {
  const now = Date.now();
  return (await allPublishedPosts()).filter((p) => isLive(p, now));
}

/** Published posts including scheduled ones (admin use, and to answer 404 for a scheduled lesson). */
export async function allPublishedPosts(): Promise<Post[]> {
  try {
    return await getPublishedPosts();
  } catch {
    return [];
  }
}

/** Saved site text rows (key/value). Throws on error so defaults are never cached by mistake. */
export const getSettingRows = cached(
  async (): Promise<{ key: string; value: unknown }[]> => {
    const { data, error } = await createPublicClient().from("site_settings").select("key, value");
    if (error) throw new Error(error.message);
    return (data as { key: string; value: unknown }[]) ?? [];
  },
  "site-settings-v1",
  [SETTINGS_TAG],
  300,
);

/** Pig Talk public board (given names only). Refreshes every minute. */
export const getPigBoard = cached(
  async (lim: number): Promise<unknown[]> => {
    const { data, error } = await createPublicClient().rpc("pig_leaderboard", { lim });
    if (error) throw new Error(error.message);
    return (data as unknown[]) ?? [];
  },
  "pig-board-v1",
  [PIG_TAG],
  60,
);
