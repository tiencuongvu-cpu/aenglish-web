import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { createClient } from "@/lib/supabase/server";
import { KIND_LABEL, postDate, type Post } from "@/lib/posts";

async function getPost(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("posts").select("*").eq("slug", slug).maybeSingle();
  return data as Post | null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return { title: post?.title ?? "Bài viết", description: post?.excerpt };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const paragraphs = post.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  return (
    <>
      <SiteHeader />
      <main className="container-x py-14">
        <article className="mx-auto max-w-2xl">
          <Link href={`/tin-tuc?loai=${post.kind}`} className="text-sm font-semibold text-coral-600">
            {KIND_LABEL[post.kind]}
          </Link>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{post.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-mute">
            <span>{postDate(post)}</span>
            {post.level && <span className="badge bg-brand-50 text-brand-700">Trình độ {post.level}</span>}
            {!post.published && <span className="badge bg-amber-100 text-amber-800">Bản nháp</span>}
          </div>
          {post.excerpt && <p className="mt-6 text-xl leading-8 text-ink">{post.excerpt}</p>}
          <div className="prose-article mt-8 border-t border-line pt-8">
            {paragraphs.map((p, i) => (
              <p key={i} className="whitespace-pre-line">{p}</p>
            ))}
          </div>
          {post.kind === "news" && (
            <div className="mt-10 rounded-2xl bg-brand-50 p-6">
              <p className="font-semibold">Muốn làm bài tập, luyện nói và nhận nhận xét cho bài này?</p>
              <p className="mt-1 text-sm text-mute">Bài tập đầy đủ dành cho học viên trong lớp An English.</p>
              <Link href="/hoc-vien" className="btn mt-4">Vào cổng học viên</Link>
            </div>
          )}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
