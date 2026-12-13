/**
 * Shared, cached copies of public data, so a page view doesn't have to wait for Supabase
 * (in Singapore) every time. Admin actions call refreshSite(), which clears these at once;
 * otherwise they refresh by themselves after a few minutes.
 */
import { unstable_cache } from "next/cache";
import { DEMO } from "@/lib/demo/mode";
import type { Post } from "@/lib/posts";
import { createPublicClient } from "@/lib/supabase/public";

export const POSTS_TAG = "posts";
export const SETTINGS_TAG = "settings";
export const PIG_TAG = "pig-board";

/** Demo mode keeps edits in memory, so it always reads live. */
export function cached<A extends unknown[], R>(fn: (...a: A) => Promise<R>, key: string, tags: string[], revalidate: number) {
  return DEMO ? fn : unstable_cache(fn, [key], { tags, revalidate });
}

/** Every published post, newest first. Throws on a database error so a failure is never cached. */
export const getPublishedPosts = cached(
  async (): Promise<Post[]> => {
    const { data, error } = await createPublicClient()
      .from("posts")
      .select("id, kind, title, slug, excerpt, body, level, published, published_at, created_at")
      .eq("published", true)
      .order("published_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data as Post[]) ?? [];
  },
  "published-posts-v1",
  [POSTS_TAG],
  600,
);

/** Published posts, or an empty list if the database can't be reached. */
export async function publishedPosts(): Promise<Post[]> {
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
