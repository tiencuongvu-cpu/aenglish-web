import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { createClient } from "@/lib/supabase/server";
import { KIND_LABEL, postDate, type Post } from "@/lib/posts";

async function getPost(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("posts").select("*").eq("slug", slug).maybeSingle();
  return data as Post | null;
}

async function getRelated(post: Post) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .neq("id", post.id)
    .order("published_at", { ascending: false })
    .limit(3);
  return (data as Post[]) ?? [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return { title: post?.title ?? "Bài viết", description: post?.excerpt };
}

const PRACTICE = [
  ["Đọc", "Đọc bản đúng trình độ của bạn, gạch chân từ mới.", "bg-lv-a2"],
  ["Từ vựng", "Ghi 5 từ khóa, đặt 2 câu với mỗi từ.", "bg-lv-b1"],
  ["Nói", "Trả lời câu hỏi Speaking, ghi âm 1–2 phút.", "bg-lv-b2"],
  ["Viết", "Viết đoạn ngắn nêu ý kiến của bạn về câu chuyện.", "bg-lv-c1"],
];

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const related = await getRelated(post);
  const paragraphs = post.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const words = post.body.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 180));
  const isNote = post.kind === "shoutout";

  return (
    <>
      <SiteHeader />
      <main>
        <header className="bg-[linear-gradient(180deg,#eef4ff_0%,#ffffff_100%)]">
          <div className="container-x py-12 sm:py-16">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-mute" aria-label="Đường dẫn">
              <Link href="/" className="hover:text-ink">Trang chủ</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/tin-tuc?loai=${post.kind}`} className="font-semibold text-brand-600 hover:underline">{KIND_LABEL[post.kind]}</Link>
            </nav>
            {isNote ? (
              <div className="relative">
              <svg viewBox="0 0 320 220" className="absolute top-0 right-0 hidden h-56 w-80 lg:block" aria-hidden="true">
                <path d="M160 20c4 22 9 40 17 47 9 7 31 9 49 12-19 7-36 14-42 24-5 10-3 30-1 49-13-15-25-30-37-32-12-1-29 9-46 20 9-17 18-33 16-45-2-12-18-23-33-35 19 2 38 4 48-2 9-6 17-20 29-38Z" fill="#ffd43b" stroke="#121a33" strokeWidth="3" strokeLinejoin="round" />
                <path d="M262 132c2 10 4 17 8 20 4 3 13 4 21 5-8 3-15 6-18 10-2 5-1 13 0 21-6-6-11-13-16-14-5 0-12 4-20 9 4-8 8-14 7-19-1-5-8-10-14-15 8 1 16 2 20-1 4-3 7-9 12-16Z" fill="#ff7a59" stroke="#121a33" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M40 150c18-10 40-12 58 2M52 175c14-6 30-6 42 2" fill="none" stroke="#3d6bff" strokeWidth="3" strokeLinecap="round" />
                <circle cx="250" cy="60" r="5" fill="#12b886" /><circle cx="60" cy="60" r="4" fill="#e64980" /><circle cx="300" cy="200" r="4" fill="#3d6bff" />
              </svg>
              <div className="relative mt-8 max-w-2xl -rotate-1 rounded-md bg-[#fff1a6] p-8 shadow-[0_18px_30px_-16px_rgba(18,26,51,0.5)] sm:p-10">
                <span className="absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-3 bg-white/70 shadow-sm" aria-hidden="true" />
                <p className="font-hand text-2xl text-coral-600">Chúc mừng!</p>
                <h1 className="mt-1 font-hand text-[40px] leading-tight text-ink sm:text-5xl">{post.title}</h1>
                {post.excerpt && <p className="mt-4 font-hand text-2xl leading-snug text-ink/75">{post.excerpt}</p>}
              </div>
              </div>
            ) : (
              <div className="mt-6 max-w-3xl">
                <h1 className="font-display text-[34px] leading-[1.15] font-semibold tracking-tight text-balance sm:text-5xl">{post.title}</h1>
                {post.excerpt && <p className="mt-5 text-xl leading-8 text-mute">{post.excerpt}</p>}
              </div>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-mute">
              <span>{postDate(post)}</span>
              <span aria-hidden="true">·</span>
              <span>{minutes} phút đọc</span>
              {post.level && <span className="badge ml-1 bg-brand-100 text-brand-700">Trình độ {post.level}</span>}
              {!post.published && <span className="badge bg-amber-100 text-amber-800">Bản nháp</span>}
            </div>
          </div>
        </header>

        <div className="container-x grid gap-12 pb-20 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="prose-article max-w-2xl pt-4">
            {paragraphs.map((p, i) => (
              <p key={i} className={`whitespace-pre-line ${i === 0 && post.kind === "news" ? "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.9] first-letter:font-semibold first-letter:text-brand-600" : ""}`}>
                {p}
              </p>
            ))}
          </article>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {post.kind === "news" ? (
              <div className="rounded-3xl border border-line bg-white p-6">
                <p className="font-display text-lg font-semibold">Luyện tập với bài này</p>
                <ol className="mt-4 space-y-4">
                  {PRACTICE.map(([t, d, c], i) => (
                    <li key={t} className="flex gap-3">
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${c}`}>{i + 1}</span>
                      <span>
                        <span className="block text-sm font-semibold">{t}</span>
                        <span className="block text-sm leading-6 text-mute">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
            <div className="rounded-3xl bg-brand-600 p-6 text-white">
              <p className="font-hand text-2xl text-sun-400">Học cùng An English</p>
              <p className="mt-1 font-display text-lg leading-snug font-semibold">Nộp bài, được chữa và theo dõi tiến bộ mỗi tuần.</p>
              <Link href="/hoc-vien" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-brand-700 hover:bg-brand-50">
                Đăng ký học viên
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="bg-paper py-16">
            <div className="container-x">
              <h2 className="section-title">Đọc tiếp</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {related.map((p, i) => (
                  <PostCard key={p.id} post={p} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
