import Link from "next/link";
import PostCard from "@/components/PostCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { createClient } from "@/lib/supabase/server";
import { KIND_LABEL, type Post } from "@/lib/posts";

export const metadata = { title: "Bài viết" };

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ loai?: string }> }) {
  const { loai } = await searchParams;
  const kind = loai === "news" || loai === "blog" || loai === "shoutout" ? loai : null;
  const supabase = await createClient();
  let q = supabase.from("posts").select("*").eq("published", true).order("published_at", { ascending: false });
  if (kind) q = q.eq("kind", kind);
  const { data } = await q;
  const posts = (data as Post[]) ?? [];
  const tabs: [string, string][] = [["", "Tất cả"], ...Object.entries(KIND_LABEL)];

  return (
    <>
      <SiteHeader />
      <main className="container-x py-14">
        <p className="eyebrow">An English</p>
        <h1 className="h1 mt-2">{kind ? KIND_LABEL[kind] : "Bài viết và bài học"}</h1>
        <nav className="mt-6 flex flex-wrap gap-2">
          {tabs.map(([k, label]) => (
            <Link
              key={k}
              href={k ? `/tin-tuc?loai=${k}` : "/tin-tuc"}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
                (kind ?? "") === k ? "border-brand-600 bg-brand-600 text-white" : "border-line text-mute hover:text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
        {!posts.length && <p className="mt-8 text-mute">Chưa có bài nào trong mục này.</p>}
      </main>
      <SiteFooter />
    </>
  );
}
