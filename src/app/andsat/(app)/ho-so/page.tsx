import Link from "next/link";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import { LogoMark } from "@/components/Logo";
import PrintButton from "@/components/PrintButton";
import { badges, streaks } from "@/lib/andsat/awards";
import { dayVi, resultsOf, scoreText, today } from "@/lib/andsat/data";
import { SKILLS } from "@/lib/andsat/engine";
import { courseName } from "@/lib/andsat/course";
import { parentFacts } from "@/lib/andsat/parent";
import { studentOr } from "@/lib/andsat/who";
import { DSAT_COURSES } from "@/lib/class-course";

export const metadata = { title: "Hồ sơ học tập" };
const long = (iso: string) => new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "numeric", month: "numeric", year: "numeric" }).format(new Date(iso));

/** Everything a student has done, on one page made for printing. */
export default async function Record({ searchParams }: { searchParams: Promise<{ em?: string }> }) {
  const { supabase, profile, sid, name, back } = await studentOr((await searchParams).em);
  const [f, results] = await Promise.all([parentFacts(supabase, sid), resultsOf(supabase, [sid], 400)]);
  const full = results.filter((r) => r.total), best = full.reduce<(typeof full)[number] | null>((a, r) => (!a || r.total! > a.total! ? r : a), null);
  const days = Object.values(f.st.days ?? {}).filter((n) => n > 0).length, run = streaks(f.st.days, today());
  const got = badges(f.st, results, today()).filter((b) => b.got);
  const rows: [string, string][] = [
    ["Điểm cao nhất", best ? `${best.total}/1600, ngày ${long(best.created_at)}` : "Chưa thi mock test"],
    ["Điểm gần nhất", f.score ? `${f.score.total}/1600 (Reading and Writing ${f.score.rw}, Math ${f.score.math})` : "Chưa thi mock test"],
    ["Số câu đã làm", `${f.st.n ?? 0} câu, đúng ${f.st.n ? Math.round(((f.st.c ?? 0) / f.st.n) * 100) : 0}%`],
    ["Số ngày học", `${days} ngày, dài nhất ${run.best} ngày liền`],
    ["Giáo trình", f.courses.length ? f.courses.map((c) => `${courseName(c.key)}: xong ${c.done}/${c.n} tuần${c.at ? `, đang ở tuần ${c.at}` : ""}`).join("; ") : "Chưa bắt đầu"],
    ["Bài thầy cô giao", f.tasks.set ? `Đã nộp ${f.tasks.done}/${f.tasks.set} bài` : "Chưa có"],
    ["Đi học", f.marked ? `${f.came}/${f.marked} buổi` : "Chưa có"],
    ["Sổ lỗi", `${f.st.err ?? 0} câu đang sửa, ${f.st.fixed ?? 0} câu đã sửa xong`],
  ];
  const skills = (sec: "R" | "M") => Object.entries(SKILLS).filter(([, v]) => v[0] === sec).map(([s, v]) => ({ s, name: v[2], st: f.st.sk?.[s] }));
  const box = "break-inside-avoid rounded-2xl border-2 border-ink bg-white p-5 print:rounded-none print:border";
  return (
    <>
      <div className="print:hidden"><AdsatHeader name={profile.full_name} role={profile.role} /></div>
      <main className="container-x max-w-4xl space-y-6 py-8 print:py-0">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden"><Link href={back} className="text-sm font-bold text-brand-700 hover:underline">{profile.role === "student" ? "Trang của tôi" : name}</Link><PrintButton>In hoặc lưu PDF</PrintButton></div>
        <div className="flex items-start justify-between gap-4"><div><h1 className="h1">{name}</h1><p className="mt-2">Hồ sơ học tập, ngày {long(new Date().toISOString())}{f.classes.length ? `. ${f.classes.map((c) => `${c.name} (${DSAT_COURSES[c.course]})`).join(", ")}` : ""}</p></div><span className="flex items-center gap-1.5"><LogoMark /><b className="font-display text-xl">DSAT</b></span></div>
        <section className={box}><h2 className="font-display text-xl font-bold">Tóm tắt</h2><dl className="mt-3 divide-y divide-line text-sm">{rows.map(([k, v]) => <div key={k} className="grid gap-1 py-2 sm:grid-cols-[180px_1fr]"><dt className="text-mute">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></section>
        {got.length > 0 && <section className={box}><h2 className="font-display text-xl font-bold">Huy hiệu</h2><p className="mt-2 text-sm">{got.map((b) => b.name).join(", ")}</p></section>}
        <section className={box}><h2 className="font-display text-xl font-bold">30 kỹ năng</h2><div className="mt-3 grid gap-x-10 gap-y-4 text-sm sm:grid-cols-2 print:grid-cols-2">{(["R", "M"] as const).map((sec) => <div key={sec}><h3 className="font-bold" lang="en">{sec === "R" ? "Reading and Writing" : "Math"}</h3><ul className="mt-1 divide-y divide-line">{skills(sec).map((x) => <li key={x.s} className="flex justify-between gap-3 py-1"><span lang="en">{x.name}</span><span className="whitespace-nowrap">{x.st && x.st[1] !== null ? <><b>{x.st[1]}%</b> trong {x.st[2]} câu</> : <span className="text-mute">Chưa luyện</span>}</span></li>)}</ul></div>)}</div></section>
        {full.length > 0 && <section className={box}><h2 className="font-display text-xl font-bold">Mock test</h2><ul className="mt-3 divide-y divide-line text-sm">{full.slice(0, 30).map((r) => <li key={r.id} className="flex flex-wrap justify-between gap-3 py-1.5"><span>{long(r.created_at)}, {r.name}</span><b>{scoreText(r)}</b></li>)}</ul></section>}
        {f.notes.length > 0 && <section className={box}><h2 className="font-display text-xl font-bold">Nhận xét của thầy cô</h2><ul className="mt-3 space-y-3 text-sm">{f.notes.map((n) => <li key={n.id}><span className="text-mute">{n.author_name}, {dayVi(n.created_at)}</span><p className="whitespace-pre-line">{n.body}</p></li>)}</ul></section>}
        <p className="text-sm text-mute">Điểm trong hồ sơ là điểm ước tính của ADSAT, không phải kết quả SAT chính thức của College Board.</p>
      </main>
    </>
  );
}
