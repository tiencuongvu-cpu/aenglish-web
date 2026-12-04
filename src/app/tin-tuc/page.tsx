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

  const intro: Record<string, string> = {
    news: "Mỗi tuần một câu chuyện thật, viết lại cho từng trình độ A2 đến C1.",
    blog: "Mẹo học, phương pháp ôn thi và kinh nghiệm luyện tiếng Anh.",
    shoutout: "Những tiến bộ đáng khen của học viên An English.",
  };

  return (
    <>
      <SiteHeader />
      <main>
        <header className="bg-[linear-gradient(180deg,#eef4ff_0%,#ffffff_100%)]">
          <div className="container-x py-12 sm:py-16">
            <p className="eyebrow">Thư viện An English</p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{kind ? KIND_LABEL[kind] : "Bài học và bài viết"}</h1>
            <p className="mt-4 max-w-2xl text-lg text-mute">{kind ? intro[kind] : "Bài học từ tin tức, mẹo học tiếng Anh và bảng vinh danh học viên."}</p>
            <nav className="mt-8 inline-flex flex-wrap gap-1 rounded-full border border-line bg-white p-1 shadow-sm">
              {tabs.map(([k, label]) => (
                <Link
                  key={k}
                  href={k ? `/tin-tuc?loai=${k}` : "/tin-tuc"}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    (kind ?? "") === k ? "bg-brand-600 text-white shadow-sm" : "text-mute hover:text-ink"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <div className="container-x pb-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <PostCard key={p.id} post={p} index={i} />
            ))}
          </div>
          {!posts.length && <p className="text-mute">Chưa có bài nào trong mục này.</p>}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
