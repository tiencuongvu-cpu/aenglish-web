/** Find a lesson by slug: a published Library post, or a unit / review / test of the Core English course. */
import { publishedPosts } from "@/lib/content/cache";
import type { Post } from "@/lib/posts";
import { coursePost } from "./online";

export async function findLessonPost(slug: string): Promise<Post | null> {
  return (await publishedPosts()).find((p) => p.slug === slug) ?? coursePost(slug);
}
