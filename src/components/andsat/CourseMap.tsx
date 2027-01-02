"use client";

import Link from "next/link";
import { useState } from "react";
import type { CourseProgress } from "@/lib/andsat/course";
import { sayQuiet, sayWhere, share, whereIs } from "@/lib/andsat/course-say";

const tone = (s: number) => (s >= 1 ? "bg-brand-600 text-white" : s >= 0.5 ? "bg-brand-200" : s > 0 ? "bg-brand-100" : "bg-paper-2 text-mute");

/**
 * The weeks of a course as a map: one student as a list of weeks, a class as students by weeks.
 * Tap a week of a student for the steps left, or the number of a week for how many students did each step.
 */
export default function CourseMap({ courses, me = false }: { courses: CourseProgress[]; me?: boolean }) {
  const [ci, setCi] = useState(0);
  const c = courses[ci], one = c.people.length === 1;
  const [pick, setPick] = useState<{ p: string | null; w: number } | null>(null);
  const first = c.people[0];
  // A student's own week, or the middle week of the class.
  const at = c.people.map((p) => whereIs(p, c.weeks)).filter((x) => one || x.started).map((x) => (x.end ? c.weeks.length - 1 : x.at)).sort((a, b) => a - b);
  const sel = pick ?? { p: one ? first.id : null, w: at[Math.floor((at.length - 1) / 2)] ?? 0 };
  const week = c.weeks[Math.min(sel.w, c.weeks.length - 1)], who = c.people.find((p) => p.id === sel.p);
  const tabs = courses.length > 1 && <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Chọn khóa">{courses.map((x, i) => <button key={x.key} type="button" aria-pressed={i === ci} onClick={() => { setCi(i); setPick(null); }} className={i === ci ? "btn" : "btn-soft"}>{x.name}</button>)}</div>;
  const cell = (p: (typeof c.people)[number], i: number) => {
    const s = share(p.w?.[i], c.weeks[i]), n = (p.w?.[i] ?? "").replace("*", "").length, all = c.weeks[i].steps.length;
    return { s, text: s >= 1 ? "Xong" : p.w ? `${n}/${all}` : "", say: s >= 1 ? "đã xong" : `${n} trên ${all} việc` };
  };
  const on = (p: string | null, w: number) => sel.p === p && sel.w === w;
  return (
    <div className="dgr" style={{ "--n": 3 } as React.CSSProperties}>
      <section className="dcd w2">
        {tabs}
        <h2>{one ? `${c.name}: ${sayWhere(first, c.weeks)}` : `${c.name}: từng em, từng tuần`}</h2>
        {one ? (
          <>
            {sayQuiet(first) && <p className={`text-sm ${whereIs(first, c.weeks).stopped ? "font-bold text-rose-500" : "text-mute"}`}>{sayQuiet(first).replace(/^./, (x) => x.toUpperCase())}.</p>}
            <ol>{c.weeks.map((w, i) => { const x = cell(first, i); return (
              <li key={w.title}><button type="button" aria-pressed={on(first.id, i)} aria-label={`${w.title}: ${x.say}`} onClick={() => setPick({ p: first.id, w: i })} className={`grid w-full grid-cols-[minmax(0,1fr)_56px_40px] sm:grid-cols-[minmax(0,1fr)_96px_44px] items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-paper-2 ${on(first.id, i) ? "bg-paper-2" : ""}`}>
                <b className="truncate">{w.title}</b><span className="h-2.5 overflow-hidden rounded-full bg-line"><span className="block h-full bg-brand-600" style={{ width: `${x.s * 100}%` }} /></span><span className="text-right text-mute">{x.text}</span>
              </button></li>); })}</ol>
          </>
        ) : c.people.length ? (
          <div className="relative overflow-x-auto">
            <table className="w-full border-separate border-spacing-1 text-sm">
              <thead><tr><th className="sticky left-0 z-10 bg-white pr-2 text-left font-semibold text-mute">Tuần</th>{c.weeks.map((w, i) => <th key={w.title} className="min-w-11 p-0"><button type="button" aria-pressed={on(null, i)} aria-label={`Cả lớp, ${w.title}`} onClick={() => setPick({ p: null, w: i })} className={`h-9 w-full rounded-lg font-bold hover:bg-paper-2 ${on(null, i) ? "outline-2 outline-ink" : ""}`}>{i + 1}</button></th>)}</tr></thead>
              <tbody>{c.people.map((p) => (
                <tr key={p.id}><th scope="row" className="sticky left-0 z-10 max-w-36 bg-white pr-2 text-left font-bold sm:max-w-52"><span className="block truncate">{p.name}</span><span className={`block text-xs font-normal ${whereIs(p, c.weeks).stopped ? "text-rose-500" : "text-mute"}`}>{whereIs(p, c.weeks).stopped ? `Dừng ${p.quiet} ngày` : sayWhere(p, c.weeks)}</span></th>
                  {c.weeks.map((w, i) => { const x = cell(p, i); return <td key={w.title} className="p-0"><button type="button" aria-pressed={on(p.id, i)} aria-label={`${p.name}, ${w.title}: ${x.say}`} onClick={() => setPick({ p: p.id, w: i })} className={`h-9 w-full rounded-lg text-xs font-bold ${tone(x.s)} ${on(p.id, i) ? "outline-2 outline-offset-1 outline-ink" : ""}`}>{x.s >= 1 ? "✓" : x.text}</button></td>; })}
                </tr>))}</tbody>
            </table>
          </div>
        ) : <p>Lớp chưa có học sinh.</p>}
      </section>
      <section className="dcd" aria-live="polite">
        <h2>{who && !one ? `${who.name}, ${week.title.split(":")[0].toLowerCase()}` : week.title}</h2>
        <p className="text-sm text-mute">{week.goal}</p>
        {who ? (
          <ul className="mt-2 divide-y divide-line text-sm">{week.steps.map(([k, t]) => { const d = who.w?.[sel.w]?.includes(k), all = who.w?.[sel.w]?.endsWith("*"); return <li key={k} className="flex justify-between gap-3 py-2"><span>{t}</span>{d ? <b className="text-brand-700">Đã xong</b> : <span className="text-mute">{all ? "Không đánh dấu" : "Chưa làm"}</span>}</li>; })}</ul>
        ) : (
          <ul className="mt-2 space-y-2.5 text-sm">{week.steps.map(([k, t]) => { const n = c.people.filter((p) => p.w?.[sel.w]?.includes(k)).length; return <li key={k}><span className="flex justify-between gap-3"><span>{t}</span><b>{n}/{c.people.length} em</b></span><span className="mt-1 block h-2 overflow-hidden rounded-full bg-line"><span className="block h-full bg-brand-600" style={{ width: `${c.people.length ? (n / c.people.length) * 100 : 0}%` }} /></span></li>; })}</ul>
        )}
        {who?.w?.[sel.w]?.endsWith("*") && <p className="mt-2 text-sm text-mute">{me ? "Bạn" : "Em"} đã tự đánh dấu cả tuần là xong.</p>}
        {who && !one && sayQuiet(who) && <p className="mt-2 text-sm">{sayQuiet(who).replace(/^./, (x) => x.toUpperCase())}.</p>}
        <p className="mt-3 flex flex-wrap gap-2">{who?.href && <Link href={who.href} className="btn-soft">Mở trang của em</Link>}<a href={c.open} className={me ? "btn" : "btn-soft"}>{me ? "Học tiếp" : "Xem giáo trình"}</a></p>
      </section>
    </div>
  );
}
