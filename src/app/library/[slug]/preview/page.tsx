import { notFound, redirect } from "next/navigation";
import LessonPage from "@/components/LessonPage";
import { getSessionProfile } from "@/lib/auth";
import type { Post } from "@/lib/posts";
import { isLive } from "@/lib/schedule";

// Draft preview for the author or the admin. Row Level Security decides who can read a draft.
export const dynamic = "force-dynamic";
export const metadata = { title: "Preview", robots: { index: false } };

export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const { supabase, user, profile } = await getSessionProfile();
  const { data } = await supabase.from("posts").select("*").eq("slug", slug).maybeSingle();
  const post = data as (Post & { author_id?: string | null }) | null;
  if (!post) notFound();
  // Published since: show the normal (fast) page.
  if (isLive(post)) redirect(`/library/${encodeURIComponent(slug)}`);
  // Scheduled: everyone may read published rows, so only the admin and the author see it before its time.
  if (post.published && profile?.role !== "admin" && (!user || post.author_id !== user.id)) notFound();
  return <LessonPage post={post} />;
}
