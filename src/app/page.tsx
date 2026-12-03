import Link from "next/link";
import PostCard from "@/components/PostCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import ShoutoutBoard from "@/components/ShoutoutBoard";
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
  { code: "A2", name: "Elementary", exam: "A2 Key, A2 Flyers", who: "Học sinh THCS, người mới lấy lại gốc", color: "bg-lv-a2", soft: "bg-mint-100", bars: 1 },
  { code: "B1", name: "Intermediate", exam: "B1 Preliminary, IELTS 4.5–5.0", who: "Giao tiếp tự tin trong học tập và công việc", color: "bg-lv-b1", soft: "bg-[#d8f5fa]", bars: 2 },
  { code: "B2", name: "Upper-Intermediate", exam: "B2 First, IELTS 5.5–6.5", who: "Chuẩn đầu ra đại học, chuẩn bị du học", color: "bg-lv-b2", soft: "bg-brand-100", bars: 3 },
  { code: "C1", name: "Advanced", exam: "C1 Advanced, IELTS 7.0+", who: "Viết và nói học thuật, nghiên cứu", color: "bg-lv-c1", soft: "bg-[#ffe1ec]", bars: 4 },
];

const FEATURES = [
  { t: "Bài học từ tin tức thật", d: "Mỗi tuần một câu chuyện mới, viết lại cho từng cấp độ.", c: "bg-brand-100 text-brand-700", icon: "M4 6h16M4 10h16M4 14h10M4 18h7" },
  { t: "Chữa Speaking và Writing", d: "Nộp bài viết hoặc ghi âm, giáo viên chấm và nhận xét.", c: "bg-coral-100 text-coral-600", icon: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3" },
  { t: "Thấy rõ tiến bộ", d: "Điểm, điểm mạnh và điểm yếu từng kỹ năng trên một trang.", c: "bg-mint-100 text-[#0c8a63]", icon: "M4 19V9M10 19V5M16 19v-7M22 19H2" },
  { t: "Lớp nhỏ, giáo viên tận tâm", d: "Giáo viên được duyệt hồ sơ, theo sát từng học viên.", c: "bg-sun-100 text-[#a67c00]", icon: "M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM21 19v-1a4 4 0 0 0-3-3.9M16 3.1a3.5 3.5 0 0 1 0 6.8" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default async function Home() {
  const posts = await loadPosts();
  const news = posts.filter((p) => p.kind === "news");
  const blog = posts.filter((p) => p.kind === "blog").slice(0, 3);
  const shoutouts = posts.filter((p) => p.kind === "shoutout").slice(0, 3);
  const lead = news[0];
  const moreNews = news.slice(1, 4);

  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero: promise on the left, hand-drawn shout-out board on the right */}
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#eef4ff_0%,#ffffff_85%)]">
          <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand-100/70 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute top-20 -right-24 h-80 w-80 rounded-full bg-coral-100/80 blur-3xl" aria-hidden="true" />
          <div className="container-x relative grid items-center gap-14 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-sm font-medium text-brand-700 shadow-sm">
                <span className="flex gap-0.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-lv-a2" />
                  <span className="h-2 w-2 rounded-full bg-lv-b1" />
                  <span className="h-2 w-2 rounded-full bg-lv-b2" />
                  <span className="h-2 w-2 rounded-full bg-lv-c1" />
                </span>
                Theo khung CEFR, A2 đến C1
              </p>
              <h1 className="mt-6 font-display text-[38px] leading-[1.12] font-semibold tracking-tight text-ink sm:text-5xl lg:text-[42px] xl:text-[46px]">
                <span className="lg:whitespace-nowrap">Học tiếng Anh từ tin tức,</span>
                <br />
                <span className="relative inline-block text-brand-600">
                  tiến bộ mỗi tuần
                  <svg viewBox="0 0 300 18" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3.5 w-full" aria-hidden="true">
                    <path d="M3 12c50-8 120-11 190-7 38 2 72 5 104 2" fill="none" stroke="#ffd43b" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-mute">
                Mỗi tuần một câu chuyện thật, viết lại cho từng trình độ. Luyện đủ 4 kỹ năng theo dạng bài Cambridge English và
                IELTS, nộp bài và được giáo viên chữa ngay trên web.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/hoc-vien" className="btn btn-lg">Đăng ký học viên</Link>
                <Link href={lead ? `/tin-tuc/${lead.slug}` : "/tin-tuc"} className="btn-ghost btn-lg">Xem bài học tuần này</Link>
              </div>
              <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-6">
                {[
                  ["4", "cấp độ CEFR"],
                  ["4", "kỹ năng"],
                  ["52", "bài học mỗi năm"],
                ].map(([n, t]) => (
                  <div key={t} className="flex items-baseline gap-2">
                    <dd className="font-display text-3xl font-semibold text-ink">{n}</dd>
                    <dt className="text-sm text-mute">{t}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <ShoutoutBoard shoutouts={shoutouts} />
          </div>
        </section>

        {/* Features */}
        <section className="container-x grid gap-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.t}>
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${f.c}`}><Icon d={f.icon} /></span>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.t}</h3>
              <p className="mt-1.5 text-sm leading-6 text-mute">{f.d}</p>
            </div>
          ))}
        </section>

        {/* This week's lesson */}
        <section id="bai-hoc" className="scroll-mt-24 bg-paper py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">English from the News</p>
                <h2 className="section-title mt-2">Bài học của tuần này</h2>
              </div>
              <Link href="/tin-tuc?loai=news" className="text-sm font-semibold text-brand-600 hover:underline">Tất cả bài học →</Link>
            </div>
            {lead ? (
              <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                <article className="relative overflow-hidden rounded-3xl bg-white p-7 shadow-[0_20px_50px_-30px_rgba(18,26,51,0.35)] sm:p-10">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    {["A2", "B1", "B2", "C1"].map((l, i) => (
                      <span key={l} className={`rounded-full px-3 py-1 text-white ${["bg-lv-a2", "bg-lv-b1", "bg-lv-b2", "bg-lv-c1"][i]}`}>{l}</span>
                    ))}
                    <span className="ml-auto text-mute">{postDate(lead)}</span>
                  </div>
                  <h3 className="mt-6 font-display text-[28px] leading-tight font-semibold sm:text-[34px]">{lead.title}</h3>
                  <p className="mt-4 max-w-2xl text-[17px] leading-8 text-mute">{lead.excerpt}</p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-2xl bg-brand-50 p-5">
                      <p className="text-xs font-semibold text-brand-700">Từ vựng trong bài</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {["announce", "be expected to", "ready-made", "guarantee"].map((w) => (
                          <span key={w} className="rounded-full bg-white px-3 py-1 text-sm font-medium text-ink shadow-sm">{w}</span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-coral-100 p-5">
                      <p className="text-xs font-semibold text-coral-600">Speaking · IELTS Part 3</p>
                      <p className="mt-2 font-medium leading-6">Who should teach young people about AI: schools, parents or tech companies?</p>
                    </div>
                  </div>
                  <Link href={`/tin-tuc/${lead.slug}`} className="btn mt-8">Đọc và làm bài</Link>
                </article>
                <div className="flex flex-col gap-4">
                  {moreNews.map((p) => (
                    <PostCard key={p.id} post={p} />
                  ))}
                  <div className="flex-1 rounded-3xl border border-line bg-white p-7">
                    <p className="font-display text-lg font-semibold">Mỗi bài học gồm</p>
                    <ul className="mt-4 space-y-3.5">
                      {[
                        ["Bài đọc 3 cấp độ", "A2, B1–B2 và C1, cùng một câu chuyện", "bg-lv-a2"],
                        ["Từ vựng và phát âm", "Từ khóa có ví dụ và bài luyện nhanh", "bg-lv-b1"],
                        ["Speaking", "Câu hỏi dạng IELTS Part 2 và Part 3, nộp ghi âm", "bg-lv-b2"],
                        ["Writing", "Đề viết theo dạng Cambridge và IELTS, được chữa", "bg-lv-c1"],
                      ].map(([t, d, c]) => (
                        <li key={t} className="flex gap-3">
                          <span className={`mt-1 h-3 w-3 shrink-0 rounded-full ${c}`} />
                          <span>
                            <span className="block text-sm font-semibold">{t}</span>
                            <span className="block text-sm text-mute">{d}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-3xl bg-brand-600 p-7 text-white">
                    <p className="font-hand text-2xl text-sun-400">Mẹo nhỏ!</p>
                    <p className="mt-1 font-display text-lg leading-snug font-semibold">Đọc bài ở cấp độ của bạn trước, rồi thử đọc cấp cao hơn một bậc.</p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-8 text-mute">Bài học đầu tiên sắp ra mắt.</p>
            )}
          </div>
        </section>

        {/* Levels */}
        <section id="khoa-hoc" className="scroll-mt-24 py-20">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Khóa học</p>
              <h2 className="section-title mt-2">Chọn lớp đúng trình độ của bạn</h2>
              <p className="mt-4 text-mute">Lộ trình bám khung tham chiếu châu Âu CEFR, định hướng các kỳ thi Cambridge English và IELTS.</p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LEVELS.map((l) => (
                <div key={l.code} className="group flex flex-col rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(18,26,51,0.4)]">
                  <div className="flex items-center justify-between">
                    <span className={`flex h-14 w-14 items-center justify-center rounded-2xl font-display text-xl font-semibold text-white ${l.color}`}>{l.code}</span>
                    <span className="flex items-end gap-1" aria-hidden="true">
                      {[1, 2, 3, 4].map((b) => (
                        <span key={b} className={`w-2 rounded-sm ${b <= l.bars ? l.color : "bg-line"}`} style={{ height: `${6 + b * 5}px` }} />
                      ))}
                    </span>
                  </div>
                  <p className="mt-5 font-display text-lg font-semibold">{l.name}</p>
                  <p className="mt-1.5 text-sm leading-6 text-mute">{l.who}</p>
                  <p className={`mt-5 rounded-xl px-3 py-2 text-xs font-medium text-ink ${l.soft}`}>Định hướng: {l.exam}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-xs text-mute">
              Chương trình do An English tự biên soạn theo khung CEFR. An English không phải trung tâm khảo thí chính thức của Cambridge.
            </p>
          </div>
        </section>

        {/* Steps + audiences */}
        <section className="bg-paper py-20">
          <div className="container-x">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Bắt đầu thế nào?</p>
              <h2 className="section-title mt-2">Ba bước, chưa tới năm phút</h2>
            </div>
            <ol className="mt-12 grid gap-5 md:grid-cols-3">
              {[
                ["Đăng ký", "Tạo tài khoản học viên bằng email, miễn phí."],
                ["Vào lớp", "Nhập mã lớp 6 ký tự giáo viên gửi cho bạn."],
                ["Học mỗi tuần", "Làm bài, nộp bài, được chữa và xem tiến bộ."],
              ].map(([t, d], i) => (
                <li key={t} className="relative rounded-3xl bg-white p-7 shadow-sm">
                  <span className="font-hand text-5xl leading-none text-brand-600">{i + 1}.</span>
                  <p className="mt-3 font-display text-xl font-semibold">{t}</p>
                  <p className="mt-1.5 text-sm leading-6 text-mute">{d}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-6 rounded-3xl bg-brand-600 p-8 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-2xl font-semibold">Bạn là học viên?</p>
                  <p className="mt-1 text-white/80">Đăng ký và vào lớp bằng mã của giáo viên.</p>
                </div>
                <Link href="/hoc-vien" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-white px-6 font-semibold text-brand-700 transition hover:bg-brand-50">Đăng ký học viên</Link>
              </div>
              <div className="flex flex-col justify-between gap-6 rounded-3xl bg-coral-500 p-8 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-2xl font-semibold">Bạn là giáo viên?</p>
                  <p className="mt-1 text-white/85">Gửi hồ sơ ngắn, quản trị duyệt là mở lớp được.</p>
                </div>
                <Link href="/giao-vien" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-white px-6 font-semibold text-coral-600 transition hover:bg-coral-100">Dạy cùng An English</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Blog */}
        {blog.length > 0 && (
          <section className="py-20">
            <div className="container-x">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Blog</p>
                  <h2 className="section-title mt-2">Mẹo học tiếng Anh</h2>
                </div>
                <Link href="/tin-tuc?loai=blog" className="text-sm font-semibold text-brand-600 hover:underline">Xem tất cả →</Link>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {blog.map((p) => (
                  <PostCard key={p.id} post={p} />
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
