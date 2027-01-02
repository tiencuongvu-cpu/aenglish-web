"use client";

import Link from "next/link";
import { useState } from "react";
import type { VState } from "@/app/andsat/actions";
import { A } from "@/lib/andsat/links";
import type { KitLesson, KitWeek } from "@/lib/andsat/weeks";
import VForm from "./VForm";

export type WeekTask = { id: string; title: string; step: string | null; due: string | null; late: boolean; /** student: the mark once handed in */ done?: string | null; href: string; /** staff */ handed?: number; total?: number };
export type WeekData = { tasks: WeekTask[]; /** slot: 1 or 2 = the lesson of the week it is, 3 or more = an extra one */ lessons: { id: string; when: string; over: boolean; slot: number }[]; /** staff: course homework set; student: steps ticked, "*" = whole week */ ticks?: string };
type Props = {
  course: string; kit: KitWeek[]; data: WeekData[]; now: number; staff?: boolean;
  /** Set one week's homework, and the page where the timetable is made; only for those who manage the class. */
  assign?: (prev: VState, f: FormData) => Promise<VState>; timetable?: string;
  children?: React.ReactNode;
};
const link = "font-semibold text-brand-700 underline underline-offset-2";
const mins = (n: number) => `${n} phút`;

/** One lesson of a week: skill pages, videos, book chapters, and for staff the lesson plan and the questions to project. */
export function LessonCard({ l, n, when, staff }: { l: KitLesson; n: number; when?: { id: string; when: string; over: boolean }; staff?: boolean }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-4">
      <p className="text-sm font-bold text-mute">Buổi {n}: {n === 1 ? "Reading and Writing" : "Math"}{when && <> · <Link href={`/andsat/buoi-hoc/${when.id}`} className={link}>{when.when}{when.over ? ", đã học" : ""}</Link></>}</p>
      <h3 className="mt-1 text-lg font-bold leading-snug">{l.title}</h3>
      {l.goal && <p className="mt-1 text-sm">{l.goal}</p>}
      {staff && l.plan && <p className="mt-3 flex flex-wrap gap-2"><a href={l.plan} className="btn">Mở giáo án</a>{l.show && <a href={l.show} className="btn-soft">Chiếu {l.shown} câu trên lớp</a>}</p>}
      <h4 className="mt-4 text-sm font-bold">Bài học và bài giảng video</h4>
      <ul className="mt-1 divide-y divide-line">{l.skills.map((s) => (
        <li key={s.id} className="py-2">
          <a href={A(`bai-${s.id.toLowerCase()}`)} className={link} lang="en">{s.name}</a>{s.vi && <span className="text-sm text-mute"> ({s.vi})</span>}
          {s.videos.map((v) => <a key={v.href} href={v.href} className="mt-1 flex gap-2 text-sm hover:underline"><span aria-hidden="true" className="text-brand-700">▶</span><span><span className="sr-only">Video: </span>{v.t} <span className="whitespace-nowrap text-mute">{mins(v.min)}</span></span></a>)}
        </li>))}</ul>
      {l.books.length > 0 && <><h4 className="mt-3 text-sm font-bold">Đọc sách</h4>
        <ul className="mt-1 space-y-1 text-sm">{l.books.flatMap((b) => b.chapters.map((c) => <li key={c.href}><a href={c.href} className={link}>{b.name}, chương {c.n}</a>{c.t && <span className="text-mute">: {c.t}</span>}</li>))}</ul></>}
    </section>
  );
}

/** A fold that starts open or closed and then belongs to the reader: new data never closes it over an answer they are reading. */
export function Fold({ title, open, children }: { title: React.ReactNode; open: boolean; children: React.ReactNode }) {
  const [first] = useState(open);
  return <details className="rounded-2xl border border-line bg-butter-100 p-4" open={first}><summary className="cursor-pointer font-bold">{title}</summary>{children}</details>;
}

/** The whole course week by week: what is taught, what to watch and read, and the homework with its state. */
export default function CourseWeeks({ course, kit, data, now, staff, assign, timetable, children }: Props) {
  const [at, setAt] = useState(now);
  const [gave, setGave] = useState(-1); // the form stays after its week is set, so its answer (who got the email) can be read
  const w = kit[at], d = data[at];
  const extra = d.tasks.filter((t) => !t.step), by = (s: string) => d.tasks.find((t) => t.step === s);
  const stepDone = (i: number, s: string) => !!(data[i].ticks?.endsWith("*") || data[i].ticks?.includes(s) || data[i].tasks.find((t) => t.step === s)?.done);
  const note = (i: number) => {
    const x = data[i];
    if (staff) { const h = x.tasks.reduce((a, t) => a + (t.handed ?? 0), 0), all = x.tasks.reduce((a, t) => a + (t.total ?? 0), 0); return x.tasks.length ? (all ? `đã nộp ${h}/${all}` : `${x.tasks.length} bài`) : "chưa giao bài"; }
    const n = kit[i].work.filter((k) => stepDone(i, k.step)).length;
    return n >= kit[i].work.length ? "xong bài tập" : `${n}/${kit[i].work.length} bài tập`;
  };
  const missing = w.work.some((k) => k.step !== "c" && !by(k.step));
  return (
    <div className="grid gap-4 lg:grid-cols-[250px_minmax(0,1fr)]" data-course-weeks>
      <nav aria-label={`Các tuần của ${course}`} className="min-w-0 lg:sticky lg:top-0 lg:self-start">
        <ol className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1.5">{kit.map((k, i) => (
          <li key={k.tag} className="shrink-0">
            <button type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`w-44 rounded-xl border px-3 py-2 text-left lg:w-full ${i === at ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
              <b className="block truncate text-sm">{k.title}</b><span className={`block text-xs ${i === at ? "text-white/80" : "text-mute"}`}>{i === now ? "Tuần này, " : ""}{note(i)}</span>
            </button>
          </li>))}</ol>
      </nav>
      <div className="min-w-0 space-y-4" aria-live="polite">
        {children}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1 basis-80"><h2 className="font-display text-2xl font-bold">{w.title}</h2><p className="mt-1 font-semibold">Mục tiêu: {w.goal}</p><p className="mt-1 max-w-3xl text-sm text-mute">{w.think}</p></div>
          {timetable && !d.lessons.length && <Link href={timetable} className="btn-soft">Xếp lịch học</Link>}
        </div>
        {d.lessons.some((x) => x.slot > 2) && <p className="text-sm"><b>Buổi thêm trong tuần:</b> {d.lessons.filter((x) => x.slot > 2).map((x, i) => <span key={x.id}>{i > 0 && ", "}<Link href={`/andsat/buoi-hoc/${x.id}`} className={link}>{x.when}</Link></span>)}</p>}
        <div className="grid gap-4 xl:grid-cols-3 md:grid-cols-2">
          {w.lessons.map((l, i) => <LessonCard key={i} l={l} n={i + 1} when={d.lessons.find((x) => x.slot === i + 1)} staff={staff} />)}
          <section className="rounded-2xl border border-line bg-white p-4 md:col-span-2 xl:col-span-1">
            <p className="text-sm font-bold text-mute">Bài về nhà</p>
            <ul className="mt-1 divide-y divide-line">
              {w.work.map((k) => {
                const t = by(k.step), ok = stepDone(at, k.step);
                return <li key={k.step} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2.5">
                  <div className="min-w-0 flex-1 basis-40"><b>{k.label}</b><p className="text-sm text-mute">{k.sub}</p>{t?.due && !t.done && <p className={`text-sm ${t.late && !staff ? "font-bold text-rose-500" : ""}`}>{t.late && !staff ? "Quá hạn " : "Hạn "}{t.due}</p>}</div>
                  {staff ? <span className="text-sm font-semibold">{t ? <><a href={t.href} className={link}>Đã giao</a>{t.total ? `, ${t.handed}/${t.total} em nộp` : ""}</> : k.step === "c" ? "Học sinh tự làm" : "Chưa giao"}</span>
                    : t ? <a href={t.href} className={t.done ? "btn-soft" : "btn btn-accent"}>{t.done ? `${t.done}, xem lại` : "Làm bài"}</a>
                    : <a href={w.open} className={ok ? "btn-soft" : "btn"}>{ok ? "Đã xong, làm lại" : "Làm bài"}</a>}
                </li>;
              })}
              {extra.map((t) => <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><div className="min-w-0 flex-1 basis-40"><b>{t.title.replace(/^Tuần \d+ · /, "")}</b>{t.due && <p className="text-sm text-mute">Hạn {t.due}</p>}</div>{staff ? <a href={t.href} className={`text-sm ${link}`}>{t.handed}/{t.total} em nộp</a> : <a href={t.href} className={t.done ? "btn-soft" : "btn btn-accent"}>{t.done ? `${t.done}, xem lại` : "Làm bài"}</a>}</li>)}
              {w.voc.length > 0 && <li className="py-2.5"><b>Từ vựng</b><p className="flex flex-wrap gap-x-3 gap-y-1 text-sm">{w.voc.map((n) => <a key={n} href={A(`tu-vung-${n}`)} className={link}>Bài {n}</a>)}</p></li>}
              <li className="py-2.5"><b>Sổ lỗi</b><p className="text-sm text-mute">{staff ? "Mỗi ngày 10 phút, làm lại các câu tới hạn." : <>Mỗi ngày 10 phút, <a href={A("so-loi")} className={link}>làm lại các câu tới hạn</a>.</>}</p></li>
              {w.extra && <li className="py-2.5"><b>Việc thêm</b><p className="text-sm text-mute">{w.extra}.</p></li>}
            </ul>
            {w.homeworkPlan && <p className="mt-1 text-sm"><a href={w.homeworkPlan} className={link}>Gợi ý giao bài trong giáo án</a></p>}
            {assign && (missing || gave === at) && (
              <VForm key={at} action={(p, f) => { setGave(at); return assign(p, f); }} label={`Giao bài ${w.tag.toLowerCase()}`} busyLabel="Đang giao…" button="btn btn-accent" className="mt-3 space-y-3 rounded-xl bg-paper-2 p-3" reset={false}>
                <input type="hidden" name="mode" value="week" /><input type="hidden" name="week" value={at} />
                <div className="flex flex-wrap gap-3"><label className="min-w-32 flex-1"><span className="label">Hạn nộp</span><input name="due_date" type="date" className="input" /></label><label className="w-28"><span className="label">Giờ</span><input name="due_time" type="time" className="input" defaultValue="21:00" /></label></div>
                <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="email" defaultChecked className="size-5" />Gửi email báo cho cả lớp</label>
              </VForm>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
