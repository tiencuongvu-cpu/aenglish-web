import Link from "next/link";
import { notFound } from "next/navigation";
import Switch from "@/components/andsat/Switch";
import { switchParentNotices } from "@/app/andsat/ops";
import { LogoMark } from "@/components/Logo";
import { courseName, stepNames } from "@/lib/andsat/course";
import { money, parentFacts, type Lang } from "@/lib/andsat/parent";
import { VN } from "@/lib/andsat/data";
import { enPeriod, looksVietnamese, splitBi, viPeriod } from "@/lib/bilingual";
import { monthName } from "@/lib/parent-report";
import { DSAT_COURSES } from "@/lib/class-course";
import { getAdsat } from "@/lib/andsat/settings";
import { dmy } from "@/lib/fees";
import { createAdminClient, type createClient } from "@/lib/supabase/server";
import { translateMany } from "@/lib/translate";

export const dynamic = "force-dynamic";
export const metadata = { title: { absolute: "Báo cáo học tập · ADSAT" }, robots: { index: false, follow: false } };

const C = {
  vi: { h: "Tiến độ khóa học", done: (a: number, n: number) => `Đã xong ${a} trên ${n} tuần`, now: (w: number) => `Đang ở tuần ${w}. Còn lại`, all: "Đã học xong cả khóa.", last: (d: number | null) => (d === null ? "" : d === 0 ? "Bước gần nhất làm hôm nay." : d === 1 ? "Bước gần nhất làm hôm qua." : `Bước gần nhất cách đây ${d} ngày.`) },
  en: { h: "Course progress", done: (a: number, n: number) => `${a} of ${n} weeks finished`, now: (w: number) => `Now in week ${w}. Still to do`, all: "The whole course is finished.", last: (d: number | null) => (d === null ? "" : d === 0 ? "The last step was done today." : d === 1 ? "The last step was done yesterday." : `The last step was done ${d} days ago.`) },
};
const T = {
  vi: { letters: "Thư tháng của thầy cô", report: "Báo cáo cho phụ huynh", other: "English", score: "Điểm thi thử gần nhất", none: "Chưa thi", goal: "Mục tiêu", month: "Học trong 30 ngày qua", days: (d: number, n: number) => `${d} ngày, ${n} câu`, att: "Đi học", of: (a: number, b: number) => `${a} trên ${b} buổi`, noatt: "Chưa có buổi nào", hw: "Bài đã nộp", hwof: (a: number, b: number) => `${a} trên ${b} bài`, nohw: "Chưa có bài tới hạn", ontime: (n: number) => `${n} bài đúng hạn`, hwh: "Bài về nhà gần đây", st: ["", "Nộp đúng hạn", "Nộp muộn", "Chưa nộp"], self: "Tự học thêm", selfx: (a: number, b: number, c: number) => `${a} video, ${b} bài học, ${c} chương sách`, missed: "Buổi đã nghỉ", exc: "có phép", abs: "không phép", scores: "Điểm các lần thi thử", est: "Điểm do ADSAT ước tính theo thang 400 đến 1600, không phải điểm chính thức của College Board.", strong: "Làm tốt", weak: "Cần luyện thêm", focus: "Sổ lỗi của em cho thấy", notes: "Thầy cô nhắn", next: "Buổi học tới", min: "phút", fees: "Học phí", paid: "Đã đóng đủ các khoản.", due: "hạn", over: "đã quá hạn", help: "Phụ huynh giúp em bằng cách nào", helps: ["Giữ một giờ học cố định mỗi ngày, từ 25 tới 40 phút là đủ.", "Hỏi em: hôm nay sai câu nào, vì sao sai? Nói lại được lý do thì mới nhớ lâu.", "Khi thi thử, cho em ngồi yên tĩnh đủ 2 giờ 14 phút như thi thật."], auto: "Dịch tự động", mail: "Email nhắc", mailx: "ADSAT gửi email ngắn khi con nộp bài muộn hoặc học phí tới hạn. Phụ huynh tắt ở đây nếu không muốn nhận.", sw: ["Đang bật", "Đang tắt"] as [string, string] },
  en: { letters: "Monthly letters from the teacher", report: "Report for parents", other: "Tiếng Việt", score: "Latest practice test", none: "Not taken yet", goal: "Goal", month: "Study in the last 30 days", days: (d: number, n: number) => `${d} days, ${n} questions`, att: "Attendance", of: (a: number, b: number) => `${a} of ${b} lessons`, noatt: "No lessons yet", hw: "Homework handed in", hwof: (a: number, b: number) => `${a} of ${b} tasks`, nohw: "None due yet", ontime: (n: number) => `${n} on time`, hwh: "Recent homework", st: ["", "On time", "Handed in late", "Not handed in"], self: "Extra self-study", selfx: (a: number, b: number, c: number) => `${a} videos, ${b} lessons, ${c} book chapters`, missed: "Lessons missed", exc: "excused", abs: "not excused", scores: "Practice test scores", est: "Scores are ADSAT's estimates on the 400 to 1600 scale, not official College Board scores.", strong: "Doing well", weak: "Needs more practice", focus: "What the mistake log shows", notes: "Messages from the teacher", next: "Next lesson", min: "minutes", fees: "Fees", paid: "Everything is paid.", due: "due", over: "overdue", help: "How you can help", helps: ["Keep one fixed study time each day. 25 to 40 minutes is enough.", "Ask: which question did you miss today, and why? Saying the reason aloud makes it stick.", "For a practice test, give a quiet room for the full 2 hours 14 minutes."], auto: "Translated automatically", mail: "Email reminders", mailx: "ADSAT sends a short email when homework is late or a fee is due. Switch it off here if you don't want them.", sw: ["On", "Off"] as [string, string] },
};

/** Opened from the private link a teacher made; the long random token is the key. Everything is in Vietnamese and in English. */
export default async function ParentPage({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ lang?: string }> }) {
  const { token } = await params, lang: Lang = (await searchParams).lang === "en" ? "en" : "vi", t = T[lang];
  if (!/^[A-Za-z0-9_-]{24,64}$/.test(token)) notFound();
  const db = createAdminClient() as unknown as Awaited<ReturnType<typeof createClient>>;
  const { data: link } = await db.from("parent_links").select("student_id").eq("token", token).maybeSingle();
  if (!link) notFound();
  const { data: s } = await db.from("profiles").select("full_name, role").eq("id", link.student_id).maybeSingle();
  if (!s || s.role !== "student") notFound();
  const { data: pref, error: noPref } = await db.from("email_prefs").select("parent_notices").eq("student_id", link.student_id).maybeSingle();
  const [f, { data: reps }] = await Promise.all([parentFacts(db, link.student_id as string), db.from("parent_reports").select("period, body").eq("student_id", link.student_id).order("period", { ascending: false }).limit(6)]);
  const letters = ((reps ?? []) as { period: string; body: string }[]).map((r) => { const b = splitBi(r.body), has = b[lang] ? lang : lang === "vi" ? "en" : "vi"; return { period: r.period, text: b[has], lang: has }; }).filter((l) => l.text);
  const pay = (await getAdsat()).pay.how;
  // Teachers write in one language; the other one is translated, and says so.
  const wrong = (x: string) => looksVietnamese(x) !== (lang === "vi");
  const tr = await translateMany([...f.notes.map((n) => n.body), ...(lang === "en" ? [...f.says, pay] : [])].filter(wrong)).catch(() => new Map<string, string>());
  const how = (wrong(pay) && tr.get(pay.trim())) || pay;
  const when = (iso: string) => new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-GB", { timeZone: VN, weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const day = (iso: string) => new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-GB", { timeZone: VN, day: "numeric", month: "numeric" }).format(new Date(iso));
  const tests = f.results.filter((r) => r.total).slice(0, 8).reverse();
  const tiles: [string, string, string?][] = [
    [t.score, f.score ? `${f.score.total}/1600` : t.none, f.score ? `R&W ${f.score.rw}, Math ${f.score.math}${f.st.plan?.goal ? `. ${t.goal} ${f.st.plan.goal}` : ""}` : undefined],
    [t.month, t.days(f.month.days, f.month.n), f.learn[0] + f.learn[1] + f.learn[2] ? `${t.self}: ${t.selfx(f.learn[0], f.learn[1], f.learn[2])}` : undefined],
    [t.att, f.marked ? t.of(f.came, f.marked) : t.noatt],
    [t.hw, f.tasks.set ? t.hwof(f.tasks.done, f.tasks.set) : t.nohw, f.tasks.set ? t.ontime(f.tasks.onTime) : undefined],
  ];
  return (
    <div lang={lang} className="min-h-screen">
      <header className="container-x flex h-16 max-w-4xl items-center justify-between"><span className="flex items-center gap-1.5"><LogoMark /><span className="font-display text-[22px] font-extrabold tracking-[-0.03em]">DSAT</span></span><Link href={lang === "vi" ? "?lang=en" : "?"} className="btn-soft" lang={lang === "vi" ? "en" : "vi"}>{t.other}</Link></header>
      <main className="container-x max-w-4xl space-y-10 py-8">
        <div><p className="font-bold text-mute">{t.report}</p><h1 className="h1 mt-1">{s.full_name}</h1><p className="mt-2">{f.classes.map((c) => `${c.name} (${DSAT_COURSES[c.course]})`).join(", ")}</p></div>
        <dl className="grid gap-3 sm:grid-cols-2">{tiles.map(([k, v, x]) => <div key={k} className="card p-5"><dt className="text-sm text-mute">{k}</dt><dd className="mt-1 font-display text-2xl font-bold">{v}</dd>{x && <dd className="text-sm">{x}</dd>}</div>)}</dl>
        {f.next && <p className="rounded-2xl bg-lilac-100 p-4"><b>{t.next}:</b> {when(f.next.starts_at)}, {f.next.minutes} {t.min}{f.next.topic ? `. ${f.next.topic}` : ""}</p>}
        {letters.length > 0 && <section><h2 className="h2 text-2xl">{t.letters}</h2><div className="mt-4 space-y-3">{letters.map((l, i) => <details key={l.period} open={i === 0} className="card"><summary className="cursor-pointer font-bold">{lang === "vi" ? viPeriod(l.period).replace(/^t/, "T") : monthName(l.period)}</summary><p className="mt-3 leading-7 whitespace-pre-line" lang={l.lang}>{l.text}</p></details>)}</div></section>}
        {f.notes.length > 0 && <section><h2 className="h2 text-2xl">{t.notes}</h2><ul className="mt-4 space-y-3">{f.notes.map((n) => <li key={n.id} className="card"><p className="text-sm text-mute">{n.author_name}, {day(n.created_at)}</p><p className="mt-1 whitespace-pre-line">{tr.get(n.body.trim()) ?? n.body}</p>{tr.has(n.body.trim()) && <p className="mt-1 text-sm text-mute">{t.auto}</p>}</li>)}</ul></section>}
        {(f.strong.length > 0 || f.weak.length > 0 || f.says.length > 0) && (
          <section className="card-pop grid gap-6 sm:grid-cols-2">
            {([[t.strong, f.strong], [t.weak, f.weak]] as [string, string[]][]).map(([h, L]) => L.length > 0 && <div key={h}><h2 className="font-display text-xl font-bold">{h}</h2><ul lang="en" className="mt-2 space-y-1">{L.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
            {(lang === "vi" ? f.says : f.says.flatMap((x) => tr.get(x.trim()) ?? [])).length > 0 && <div className="sm:col-span-2"><h2 className="font-display text-xl font-bold">{t.focus}</h2><ul className="mt-2 list-disc space-y-1.5 pl-5">{(lang === "vi" ? f.says : f.says.flatMap((x) => tr.get(x.trim()) ?? [])).map((x) => <li key={x}>{x}</li>)}</ul></div>}
          </section>
        )}
        {f.courses.length > 0 && <section><h2 className="h2 text-2xl">{C[lang].h}</h2><div className="mt-4 space-y-3">{f.courses.map((c) => <div key={c.key} className="card"><p className="flex flex-wrap justify-between gap-2"><b>{courseName(c.key, lang)}</b><span>{C[lang].done(c.done, c.n)}</span></p><div className="mt-2 h-3 overflow-hidden rounded-full bg-paper-2"><div className="h-full rounded-full bg-brand-500" style={{ width: `${(c.done / c.n) * 100}%` }} /></div><p className="mt-3">{c.at ? `${C[lang].now(c.at)}: ${stepNames(c.left, lang).map((x) => x.toLowerCase().replace("toán", "Toán")).join(", ")}.` : C[lang].all}</p>{c.quiet !== null && <p className="mt-1 text-sm text-mute">{C[lang].last(c.quiet)}</p>}</div>)}</div></section>}
        {f.tasks.recent.length > 0 && <section><h2 className="h2 text-2xl">{t.hwh}</h2><ul className="card mt-4 divide-y divide-line">{f.tasks.recent.map((x) => <li key={x.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5"><span><b>{x.title}</b>{x.due && <span className="text-mute"> {t.due} {day(x.due)}</span>}</span><span className="flex items-center gap-3">{x.mark && /\d/.test(x.mark) && <b>{x.mark}</b>}<span className={`badge ${x.state === 3 ? "bg-rose-100" : x.state === 2 ? "bg-butter-300" : "bg-lime-100"}`}>{t.st[x.state]}</span></span></li>)}</ul></section>}
        {f.missed.length > 0 && <section><h2 className="h2 text-2xl">{t.missed}</h2><ul className="card mt-4 divide-y divide-line">{f.missed.map((x) => <li key={x.day + x.title} className="py-2.5"><b>{day(x.day)}</b> {x.title} <span className="text-mute">({x.status === "excused" ? t.exc : t.abs})</span></li>)}</ul></section>}
        {tests.length > 0 && <section><h2 className="h2 text-2xl">{t.scores}</h2><ol className="card mt-4 space-y-2">{tests.map((r) => <li key={r.id} className="grid grid-cols-[52px_1fr_48px] items-center gap-3 text-sm"><span className="text-mute">{day(r.created_at)}</span><span className="h-3 rounded-full bg-paper-2"><span className="block h-full rounded-full bg-brand-500" style={{ width: `${((r.total! - 400) / 1200) * 100}%` }} /></span><b>{r.total}</b></li>)}</ol><p className="mt-3 text-sm text-mute">{t.est}</p></section>}
        {f.fees.any && <section><h2 className="h2 text-2xl">{t.fees}</h2>{f.fees.list.length ? <ul className="card mt-4 divide-y divide-line">{f.fees.list.map((b) => <li key={b.id} className="flex flex-wrap justify-between gap-3 py-2.5"><span>{lang === "vi" ? viPeriod(b.period) : enPeriod(b.period)}{b.due ? `, ${t.due} ${dmy(b.due)}` : ""}{b.late ? <b className="text-rose-500"> ({t.over})</b> : null}</span><b>{money(b.owed, lang)}</b></li>)}</ul> : <p className="mt-3">{t.paid}</p>}{f.fees.list.length > 0 && <p className="mt-3 leading-7 whitespace-pre-line">{how}</p>}</section>}
        <section><h2 className="h2 text-2xl">{t.help}</h2><ul className="mt-3 list-disc space-y-2 pl-5 leading-7">{t.helps.map((x) => <li key={x}>{x}</li>)}</ul></section>
        {!noPref && <section id="email-nhac"><h2 className="h2 text-2xl">{t.mail}</h2><p className="mt-2 mb-3">{t.mailx}</p><Switch initial={pref?.parent_notices !== false} action={switchParentNotices.bind(null, token)} words={t.sw} /></section>}
      </main>
    </div>
  );
}
