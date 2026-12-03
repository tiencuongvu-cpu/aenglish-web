import Link from "next/link";
import PostCard from "@/components/PostCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import LevelStrip from "@/components/LevelStrip";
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
  { code: "A2", name: "Elementary", exam: "A2 Key, A2 Flyers", who: "Học sinh THCS, người mất gốc", bg: "bg-lv-a2" },
  { code: "B1", name: "Intermediate", exam: "B1 Preliminary, IELTS 4.5–5.0", who: "Giao tiếp tự tin hằng ngày", bg: "bg-lv-b1" },
  { code: "B2", name: "Upper-Intermediate", exam: "B2 First, IELTS 5.5–6.5", who: "Du học, đầu ra đại học", bg: "bg-lv-b2" },
  { code: "C1", name: "Advanced", exam: "C1 Advanced, IELTS 7.0+", who: "Học thuật, nghiên cứu, việc làm", bg: "bg-lv-c1" },
];

const STRIPES = ["bg-lv-a2", "bg-lv-b1", "bg-lv-b2", "bg-lv-c1"];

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
        <section className="relative overflow-hidden bg-navy text-white">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block" aria-hidden="true">
            <div className="absolute top-0 right-0 h-40 w-40 bg-lv-b1/90" />
            <div className="absolute top-40 right-40 h-24 w-24 bg-lv-a2/90" />
            <div className="absolute right-0 bottom-0 h-56 w-56 bg-lv-c1/85" />
            <div className="absolute bottom-56 right-56 h-16 w-16 bg-sun-400" />
          </div>
          <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-sun-400">
                <span className="h-2 w-2 rounded-full bg-sun-400" /> Bài học mới mỗi tuần
              </p>
              <h1 className="mt-6 font-display text-[40px] leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-[60px]">
                Học tiếng Anh từ tin tức của tuần này
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
                Mỗi tuần một câu chuyện thật, viết lại cho từng trình độ A2 đến C1. Luyện đủ 4 kỹ năng theo dạng bài
                Cambridge English và IELTS, nộp bài và được giáo viên chữa ngay trên web.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/hoc-vien" className="btn-accent btn-lg w-full sm:w-auto">Đăng ký học viên</Link>
                <Link href={lead ? `/tin-tuc/${lead.slug}` : "/tin-tuc"} className="btn-outline-light btn-lg w-full sm:w-auto">Xem bài học tuần này</Link>
              </div>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6">
                {[
                  ["Cấp độ", "A2 – C1"],
                  ["Bài mới", "Mỗi tuần"],
                  ["Kỹ năng", "4 kỹ năng"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs text-white/60">{k}</dt>
                    <dd className="mt-1 font-display text-xl font-semibold sm:text-2xl">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* This week's lesson card */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="rounded-xl bg-white p-6 text-ink shadow-2xl shadow-black/30 sm:p-8">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-brand-600">English from the News</span>
                  <span className="text-mute">{lead ? postDate(lead) : "Tuần này"}</span>
                </div>
                <div className="mt-4 flex gap-1.5 text-xs font-bold text-white">
                  <span className="rounded bg-lv-a2 px-2.5 py-1">A2</span>
                  <span className="rounded bg-lv-b1 px-2.5 py-1">B1</span>
                  <span className="rounded bg-lv-b2 px-2.5 py-1 ring-2 ring-lv-b2 ring-offset-2">B2</span>
                  <span className="rounded bg-lv-c1 px-2.5 py-1">C1</span>
                </div>
                <h2 className="mt-5 font-display text-2xl leading-snug font-semibold">
                  {lead?.title ?? "Teaching the Teachers: AI Lessons Come to Colombian Classrooms"}
                </h2>
                <p className="mt-3 text-sm leading-6 text-mute">
                  {lead?.excerpt ?? "1,600 teachers in Colombia will learn to teach AI. Why start with teachers?"}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["announce", "be expected to", "ready-made", "guarantee"].map((w) => (
                    <span key={w} className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                      {w}
                    </span>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-[auto_1fr] items-start gap-3 rounded-lg bg-sun-100 p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-bold text-sun-400">S</span>
                  <div>
                    <p className="text-xs font-semibold text-mute">Speaking · IELTS Part 3</p>
                    <p className="mt-1 text-sm font-medium">Who should teach young people about AI: schools, parents or tech companies?</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Levels */}
        <section id="khoa-hoc" className="scroll-mt-28 py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="eyebrow">Lộ trình theo khung CEFR</p>
                <h2 className="section-title mt-2">Chọn lớp đúng trình độ của bạn</h2>
              </div>
              <Link href="/hoc-vien" className="btn-ghost">Đăng ký học viên</Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LEVELS.map((l) => (
                <div key={l.code} className="group overflow-hidden rounded-xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10">
                  <div className={`${l.bg} flex h-28 items-end justify-between p-5 text-white`}>
                    <span className="font-display text-5xl leading-none font-semibold">{l.code}</span>
                    <span className="text-sm font-semibold text-white/90">{l.name}</span>
                  </div>
                  <div className="space-y-2 p-5">
                    <p className="font-semibold">{l.who}</p>
                    <p className="text-sm text-mute">Định hướng: {l.exam}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-mute">
              Chương trình do An English tự biên soạn theo khung CEFR. An English không phải trung tâm khảo thí chính thức của Cambridge.
            </p>
          </div>
        </section>

        {/* News lessons */}
        <section id="tin-tuc" className="scroll-mt-28 bg-paper py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">English from the News</p>
                <h2 className="section-title mt-2">Bài học từ tin tức mới nhất</h2>
              </div>
              <Link href="/tin-tuc?loai=news" className="text-sm font-bold text-brand-700 hover:underline">Xem tất cả bài học →</Link>
            </div>
            {news.length ? (
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <PostCard post={news[0]} large />
                </div>
                <div className="grid gap-6">
                  {news.slice(1, 3).map((p) => (
                    <PostCard key={p.id} post={p} />
                  ))}
                  {news.length < 3 && (
                    <div className="flex flex-col justify-center rounded-xl bg-navy p-6 text-white">
                      <p className="font-display text-xl font-semibold">Mỗi tuần một bài mới</p>
                      <p className="mt-2 text-sm leading-6 text-white/75">Bài đọc 3 cấp độ, từ vựng, câu hỏi Speaking và Writing đi kèm.</p>
                      <Link href="/hoc-vien" className="btn-accent mt-5 self-start">Đăng ký để làm bài</Link>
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
        <section id="vinh-danh" className="scroll-mt-28 py-20">
          <div className="container-x">
            <p className="eyebrow">Vinh danh</p>
            <h2 className="section-title mt-2">Những tiến bộ đáng khen trong tuần</h2>
            {shoutouts.length ? (
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {shoutouts.map((s, i) => (
                  <Link
                    key={s.id}
                    href={`/tin-tuc/${s.slug}`}
                    className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white p-6 pl-8 transition hover:shadow-lg hover:shadow-brand-900/10"
                  >
                    <span className={`absolute inset-y-0 left-0 w-2 ${STRIPES[i % 4]}`} aria-hidden="true" />
                    <span className="inline-flex self-start rounded-full bg-sun-100 px-2.5 py-0.5 text-xs font-bold text-navy">★ Học viên nổi bật</span>
                    <h3 className="mt-3 text-lg leading-snug font-bold group-hover:text-brand-700">{s.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-mute">{s.excerpt}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-xl border border-dashed border-line bg-paper p-8 text-mute">
                Học viên nổi bật mỗi tuần sẽ được vinh danh tại đây: tiến bộ nhanh nhất, chăm chỉ nhất, bài làm sáng tạo nhất.
              </div>
            )}
          </div>
        </section>

        {/* Audiences */}
        <section className="container-x grid gap-6 pb-20 md:grid-cols-2">
          <div className="flex flex-col rounded-xl bg-brand-50 p-8 sm:p-10">
            <p className="eyebrow">Dành cho học viên</p>
            <h2 className="mt-2 font-display text-3xl font-semibold">Học, nộp bài, xem tiến bộ</h2>
            <ul className="mt-6 space-y-3 text-ink/85">
              {["Tự đăng ký, nhập mã lớp giáo viên đưa để vào lớp", "Nộp bài viết, file hoặc ghi âm bài nói ngay trên web", "Xem điểm, nhận xét và điểm mạnh, yếu từng kỹ năng"].map((t) => (
                <li key={t} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-lv-b2" />{t}</li>
              ))}
            </ul>
            <Link href="/hoc-vien" className="btn btn-lg mt-8 self-start">Đăng ký học viên</Link>
          </div>
          <div className="flex flex-col rounded-xl bg-navy p-8 text-white sm:p-10">
            <p className="text-sm font-bold text-sun-400">Dành cho giáo viên</p>
            <h2 className="mt-2 font-display text-3xl font-semibold">Mở lớp cùng An English</h2>
            <ul className="mt-6 space-y-3 text-white/85">
              {["Gửi hồ sơ ngắn, quản trị xem và duyệt", "Tạo lớp, giao bài, chấm bài nói và bài viết", "Dùng kho bài học tin tức 4 cấp độ mỗi tuần"].map((t) => (
                <li key={t} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-sun-400" />{t}</li>
              ))}
            </ul>
            <Link href="/giao-vien" className="btn-accent btn-lg mt-8 self-start">Đăng ký giáo viên</Link>
          </div>
        </section>

        {/* Blog */}
        {blog.length > 0 && (
          <section className="border-t border-line py-20">
            <div className="container-x">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Blog</p>
                  <h2 className="section-title mt-2">Mẹo học và bài viết mới</h2>
                </div>
                <Link href="/tin-tuc?loai=blog" className="text-sm font-bold text-brand-700 hover:underline">Xem tất cả →</Link>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {blog.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Steps + CTA */}
        <section className="bg-sun-400">
          <div className="container-x grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <h2 className="font-display text-4xl leading-tight font-semibold text-navy">Bắt đầu trong 3 bước</h2>
              <p className="mt-3 text-navy/80">Tạo tài khoản miễn phí, vào lớp bằng mã của giáo viên và học ngay bài của tuần này.</p>
              <Link href="/hoc-vien" className="btn btn-lg mt-7">Đăng ký học viên</Link>
            </div>
            <ol className="grid gap-4 sm:grid-cols-3">
              {[
                ["Đăng ký", "Tạo tài khoản học viên bằng email trong 1 phút."],
                ["Vào lớp", "Nhập mã lớp 6 ký tự giáo viên gửi cho bạn."],
                ["Học mỗi tuần", "Làm bài, nộp bài, được chữa và theo dõi tiến bộ."],
              ].map(([t, d], i) => (
                <li key={t} className="rounded-xl bg-white p-6 shadow-sm">
                  <span className="font-display text-4xl font-semibold text-brand-600">{i + 1}</span>
                  <p className="mt-3 text-lg font-bold text-navy">{t}</p>
                  <p className="mt-1 text-sm leading-6 text-mute">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <LevelStrip />
      </main>
      <SiteFooter />
    </>
  );
}
