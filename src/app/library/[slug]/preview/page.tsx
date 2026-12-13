import { notFound, redirect } from "next/navigation";
import LessonPage from "@/components/LessonPage";
import type { Post } from "@/lib/posts";
import { createClient } from "@/lib/supabase/server";

// Draft preview for the author or the admin. Row Level Security decides who can read a draft.
export const dynamic = "force-dynamic";
export const metadata = { title: "Preview", robots: { index: false } };

export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const supabase = await createClient();
  const { data } = await supabase.from("posts").select("*").eq("slug", slug).maybeSingle();
  const post = data as Post | null;
  if (!post) notFound();
  // Published since: show the normal (fast) page.
  if (post.published) redirect(`/library/${encodeURIComponent(slug)}`);
  return <LessonPage post={post} />;
}
