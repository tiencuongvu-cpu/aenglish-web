import Link from "next/link";
import PostCard from "@/components/PostCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { createClient } from "@/lib/supabase/server";
import { postDate, type Post } from "@/lib/posts";


async function loadPosts(): Promise<Post[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("posts")
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .limit(30);
    return (data as Post[]) ?? [];
  } catch {
    return [];
  }
}

const LEVELS = [
  { code: "A2", name: "Elementary", exam: "A2 Key, A2 Flyers" },
  { code: "B1", name: "Intermediate", exam: "B1 Preliminary" },
  { code: "B2", name: "Upper-Intermediate", exam: "B2 First, IELTS 5.5–6.5" },
  { code: "C1", name: "Advanced Academic", exam: "C1 Advanced, IELTS 7.0+" },
];

export default async function Home() {
  const posts = await loadPosts();
  const news = posts.filter((p) => p.kind === "news");
  const blog = posts.filter((p) => p.kind === "blog").slice(0, 3);
  const shoutouts = posts.filter((p) => p.kind === "shoutout").slice(0, 6);
  const lead = news[0];

  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
          <div className="container-x grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
            <div>
              <p className="eyebrow">Lớp tiếng Anh theo chuẩn CEFR · A2 đến C1</p>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[56px]">
                Học tiếng Anh từ <span className="text-brand-600">tin tức của tuần này</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-mute">
                Mỗi tuần một câu chuyện thật, viết lại cho từng trình độ. Luyện đọc, nói, viết theo dạng bài Cambridge và
                IELTS, nộp bài và được chữa ngay trên web.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/hoc-vien" className="btn px-6 py-3 text-base">Vào cổng học viên</Link>
                <Link href="/giao-vien" className="btn-ghost px-6 py-3 text-base">Dạy cùng An English</Link>
              </div>
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
                <div>
                  <dt className="text-xs text-mute">Mỗi bài học</dt>
                  <dd className="mt-1 text-lg font-extrabold sm:text-2xl">3 cấp độ</dd>
                </div>
                <div>
                  <dt className="text-xs text-mute">Cập nhật</dt>
                  <dd className="mt-1 text-lg font-extrabold sm:text-2xl">Hằng tuần</dd>
                </div>
                <div>
                  <dt className="text-xs text-mute">Kỹ năng</dt>
                  <dd className="mt-1 text-lg font-extrabold sm:text-2xl">4 kỹ năng</dd>
                </div>
              </dl>
            </div>

            {/* Picture: this week's lesson as a stack of level cards */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="absolute -top-6 -right-4 h-40 w-40 rounded-full bg-coral-100 blur-2xl" aria-hidden="true" />
              <div className="absolute top-6 left-6 right-0 h-full rotate-3 rounded-3xl bg-brand-100" aria-hidden="true" />
              <div className="relative rounded-3xl border border-line bg-white p-6 shadow-2xl shadow-brand-200/50 sm:p-8">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-coral-600">English from the News</span>
                  <span className="text-mute">{lead ? postDate(lead) : "Tuần này"}</span>
                </div>
                <div className="mt-4 flex gap-1.5 text-xs font-bold">
                  <span className="rounded-lg bg-paper px-3 py-1.5 text-mute">A2</span>
                  <span className="rounded-lg bg-brand-600 px-3 py-1.5 text-white">B1–B2</span>
                  <span className="rounded-lg bg-paper px-3 py-1.5 text-mute">C1</span>
                </div>
                <h2 className="mt-5 text-2xl font-bold leading-snug tracking-tight">
                  {lead?.title ?? "Teaching the Teachers: AI Lessons Come to Colombian Classrooms"}
                </h2>
                <p className="mt-3 text-sm leading-6 text-mute">
                  {lead?.excerpt ?? "1,600 teachers in Colombia will learn to teach AI. Why start with teachers?"}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["announce", "be expected to", "ready-made", "guarantee"].map((w) => (
                    <span key={w} className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                      {w}
                    </span>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-[auto_1fr] items-start gap-3 rounded-2xl bg-paper p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-coral-500 text-sm font-bold text-white">S</span>
                  <div>
                    <p className="text-xs font-semibold text-mute">Speaking · IELTS Part 3</p>
                    <p className="mt-1 text-sm font-medium">Who should teach young people about AI: schools, parents or tech companies?</p>
                  </div>
                </div>
                {lead && (
                  <Link href={`/tin-tuc/${lead.slug}`} className="mt-6 inline-flex text-sm font-semibold text-brand-700 hover:underline">
                    Đọc bài tuần này →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Two portals */}
        <section id="lop-hoc" className="container-x scroll-mt-20 py-16">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col rounded-3xl bg-brand-600 p-8 text-white sm:p-10">
              <p className="text-sm font-semibold text-brand-100">Dành cho học viên</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">Học, nộp bài, xem tiến bộ</h2>
              <ul className="mt-6 space-y-3 text-white/90">
                <li>Tự đăng ký, nhập mã lớp giáo viên đưa để vào lớp</li>
                <li>Bài tập có hạn nộp, nộp bài viết, file hoặc ghi âm</li>
                <li>Điểm, nhận xét và tiến độ của bạn ở một nơi</li>
              </ul>
              <Link href="/hoc-vien" className="mt-8 inline-flex self-start rounded-xl bg-white px-6 py-3 font-semibold text-brand-700 hover:bg-brand-50">
                Cổng học viên
              </Link>
            </div>
            <div className="flex flex-col rounded-3xl bg-brand-900 p-8 text-white sm:p-10">
              <p className="text-sm font-semibold text-coral-500">Dành cho giáo viên</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">Mở lớp cùng An English</h2>
              <ul className="mt-6 space-y-3 text-white/90">
                <li>Đăng ký hồ sơ, quản trị duyệt trong 1–2 ngày</li>
                <li>Tạo lớp, giao bài, chấm bài nói và bài viết</li>
                <li>Dùng kho bài học tin tức 3 cấp độ mỗi tuần</li>
              </ul>
              <Link href="/giao-vien" className="mt-8 inline-flex self-start rounded-xl bg-coral-500 px-6 py-3 font-semibold text-white hover:bg-coral-600">
                Cổng giáo viên
              </Link>
            </div>
          </div>
        </section>

        {/* News lessons */}
        <section id="tin-tuc" className="scroll-mt-20 bg-paper py-16">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">English from the News</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight">Bài học từ tin tức mới nhất</h2>
              </div>
              <Link href="/tin-tuc?loai=news" className="text-sm font-semibold text-brand-700 hover:underline">Xem tất cả →</Link>
            </div>
            {news.length ? (
              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <PostCard post={news[0]} large />
                </div>
                <div className="grid gap-6">
                  {news.slice(1, 3).map((p) => (
                    <PostCard key={p.id} post={p} />
                  ))}
                  {news.length < 2 && (
                    <div className="flex items-center rounded-2xl border border-dashed border-brand-200 p-6 text-sm leading-6 text-mute">
                      Bài tin tức mới được đăng mỗi tuần. Đăng ký tài khoản để làm bài tập kèm theo.
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-8 text-mute">Bài học đầu tiên sắp ra mắt.</p>
            )}
          </div>
        </section>

        {/* Shout-outs */}
        <section id="vinh-danh" className="container-x scroll-mt-20 py-16">
          <p className="eyebrow">Vinh danh</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">Những tiến bộ đáng khen trong tuần</h2>
          {shoutouts.length ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shoutouts.map((s) => (
                <Link
                  key={s.id}
                  href={`/tin-tuc/${s.slug}`}
                  className="relative overflow-hidden rounded-2xl border border-coral-100 bg-gradient-to-br from-coral-100/70 to-white p-6 transition hover:shadow-lg"
                >
                  <span className="text-3xl font-extrabold text-coral-500" aria-hidden="true">★</span>
                  <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-mute">{s.excerpt}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-coral-500/40 bg-coral-100/40 p-8 text-mute">
              Học viên nổi bật mỗi tuần sẽ được vinh danh tại đây: tiến bộ nhanh nhất, chăm chỉ nhất, bài làm sáng tạo nhất.
            </div>
          )}
        </section>

        {/* Levels */}
        <section className="border-y border-line bg-white py-16">
          <div className="container-x">
            <p className="eyebrow">Lộ trình theo khung CEFR</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">Chọn lớp đúng trình độ của bạn</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {LEVELS.map((l, i) => (
                <div key={l.code} className="rounded-2xl border border-line p-6">
                  <div className="flex items-end gap-1">
                    {LEVELS.map((_, j) => (
                      <span
                        key={j}
                        className={`w-3 rounded-sm ${j <= i ? "bg-brand-600" : "bg-brand-100"}`}
                        style={{ height: `${10 + j * 7}px` }}
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-3xl font-extrabold text-brand-700">{l.code}</p>
                  <p className="font-semibold">{l.name}</p>
                  <p className="mt-2 text-sm text-mute">Định hướng: {l.exam}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-mute">
              Chương trình do An English tự biên soạn theo khung CEFR; không phải chương trình chính thức của Cambridge.
            </p>
          </div>
        </section>

        {/* Blog */}
        {blog.length > 0 && (
          <section className="container-x py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Blog</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight">Bài viết mới</h2>
              </div>
              <Link href="/tin-tuc?loai=blog" className="text-sm font-semibold text-brand-700 hover:underline">Xem tất cả →</Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {blog.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </section>
        )}

        {/* How it works + CTA */}
        <section className="container-x py-16">
          <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 p-8 text-white sm:p-12">
            <h2 className="text-3xl font-bold tracking-tight">Bắt đầu trong 3 bước</h2>
            <ol className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                ["Đăng ký", "Tạo tài khoản học viên bằng email trong 1 phút."],
                ["Vào lớp", "Nhập mã lớp 6 ký tự giáo viên đưa cho bạn."],
                ["Học mỗi tuần", "Làm bài tin tức, nộp bài, được chữa và theo dõi tiến bộ."],
              ].map(([t, d], i) => (
                <li key={t} className="rounded-2xl bg-white/10 p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-coral-500 font-bold">{i + 1}</span>
                  <p className="mt-4 text-lg font-semibold">{t}</p>
                  <p className="mt-1 text-sm leading-6 text-white/80">{d}</p>
                </li>
              ))}
            </ol>
            <Link href="/hoc-vien" className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-brand-700 hover:bg-brand-50">
              Đăng ký học viên
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
