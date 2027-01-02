"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { PlanDay } from "@/lib/andsat/day-plan";
import { addDay, DAYS, dm, dow, offOn, type Break } from "@/lib/andsat/timetable";

/** hoc: a lesson. han: homework due. */
export type Ev = { id: string; date: string; time: string; kind: "hoc" | "han"; t: string; sub?: string; href: string; done?: boolean };
const KIND: Record<string, string> = { doc: "Đọc", xem: "Xem", lam: "Làm", tu: "Từ vựng", loi: "Ôn lỗi" };
/** The word in the left column already says read, watch or vocabulary. */
const bare = (t: string) => t.replace(/^(Đọc|Video|Từ vựng,|Ôn từ vựng,) /, "").replace(/^b/, "B");
const SHORT = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const monday = (d: string) => addDay(d, -dow(d));
const go = (href: string) => (href.startsWith("/andsat/index.html") ? "a" : Link);

/** A month of lessons, deadlines and daily study. Tap a day to see what is on it. */
export default function Month({ today, events, days = [], off = [], plan = "Tự học" }: { today: string; events: Ev[]; days?: PlanDay[]; off?: Break[]; plan?: string }) {
  const [month, setMonth] = useState(today.slice(0, 7)), [day, setDay] = useState(today), [whole, setWhole] = useState(false);
  const weeks = [...new Set(days.map((d) => d.week))];
  const from = monday(`${month}-01`), next = addDay(`${month}-28`, 7).slice(0, 7), prev = addDay(`${month}-01`, -1).slice(0, 7);
  const cells = Array.from({ length: 42 }, (_, i) => addDay(from, i)).filter((d, i, all) => i < 28 || all.slice(i - (i % 7), i - (i % 7) + 7).some((x) => x.startsWith(month)));
  const on = (d: string) => events.filter((e) => e.date === d).sort((a, b) => a.time.localeCompare(b.time));
  const mine = on(day), study = days.filter((d) => d.date === day).flatMap((d) => d.items), rest = offOn(day, off), coming = events.filter((e) => e.kind === "hoc" && e.date > day).sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))[0];
  const turn = (m: string) => { setMonth(m); setDay(m === today.slice(0, 7) ? today : (events.filter((e) => e.date.startsWith(m)).sort((a, b) => a.date.localeCompare(b.date))[0]?.date ?? `${m}-01`)); };
  const pick = (d: string) => { setDay(d); if (!d.startsWith(month)) setMonth(d.slice(0, 7)); };
  const side = useRef<HTMLElement>(null);
  // In the long list of a phone the day's work is far below: go there.
  const show = (d: string) => { pick(d); requestAnimationFrame(() => { if (innerWidth < 1024) side.current?.scrollIntoView({ behavior: "smooth", block: "center" }); }); };
  const sum = study.reduce((a, x) => a + x.min, 0);
  return (
    <div className="grid h-full gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <section className="dcd flex flex-col">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><h2 className="!m-0 whitespace-nowrap">{whole ? "Cả khóa, từng ngày" : `Tháng ${+month.slice(5)}/${month.slice(0, 4)}`}</h2><span className="flex flex-wrap justify-end gap-1.5">{days.length > 0 && <button type="button" className="btn-soft" onClick={() => setWhole(!whole)}>{whole ? "Xem theo tháng" : "Xem cả khóa"}</button>}{!whole && <><button type="button" className="btn-soft" aria-label="Tháng trước" onClick={() => turn(prev)}>‹</button><button type="button" className="btn-soft" onClick={() => turn(today.slice(0, 7))}>Hôm nay</button><button type="button" className="btn-soft" aria-label="Tháng sau" onClick={() => turn(next)}>›</button></>}</span></div>
        {whole ? weeks.map((w) => (
          <details key={w} open={days.some((d) => d.week === w && d.date >= today) && !days.some((d) => d.week < w && d.date >= today)} className="border-t border-line py-2">
            <summary className="cursor-pointer font-bold">Tuần {w}<span className="ml-2 text-sm font-semibold text-mute">{dm(days.find((d) => d.week === w)!.date)} đến {dm(days.findLast((d) => d.week === w)!.date)}</span></summary>
            <ul className="mt-1">{days.filter((d) => d.week === w).map((d) => { const L = on(d.date).filter((e) => e.kind === "hoc"); return (
              <li key={d.date}><button type="button" onClick={() => show(d.date)} aria-pressed={d.date === day} className={`grid w-full grid-cols-[5.5rem_1fr] gap-2 rounded-lg px-2 py-1.5 text-left text-sm ${d.date === day ? "bg-brand-50" : "hover:bg-paper-2"}`}>
                <b>{SHORT[dow(d.date)]} {dm(d.date)}</b><span>{L.map((e) => <b key={e.id} className="block">Buổi học {e.time}: {e.t.replace(/^Tuần \d+, buổi \d: /, "")}</b>)}<span className="text-mute">{d.items.filter((x) => !x.more).map((x) => x.t).join("; ")}</span></span>
              </button></li>); })}</ul>
          </details>
        )) : <>
        <div className="grid grid-cols-7 text-center text-xs font-bold text-mute" aria-hidden="true">{SHORT.map((d) => <span key={d} className="py-1">{d}</span>)}</div>
        <div className="grid flex-1 auto-rows-fr grid-cols-7 gap-px overflow-hidden rounded-xl border border-line bg-line">
          {cells.map((d) => {
            const L = on(d), lesson = L.filter((e) => e.kind === "hoc"), due = L.filter((e) => e.kind === "han"), h = offOn(d, off), work = days.find((x) => x.date === d), todo = work?.items.filter((x) => !x.more).length ?? 0, all = !!work?.items.length && work.items.every((x) => x.done || x.more);
            return (
              <button key={d} type="button" onClick={() => pick(d)} aria-pressed={d === day} aria-label={`${DAYS[dow(d)]} ${dm(d)}${lesson.length ? `, ${lesson.length} buổi học` : ""}${due.length ? `, ${due.length} bài đến hạn` : ""}${todo ? `, ${todo} việc tự học` : ""}${h ? `, ${h.name}` : ""}`}
                className={`flex min-h-13 flex-col gap-0.5 overflow-hidden p-1 text-left text-xs sm:min-h-16 sm:p-1.5 ${d.startsWith(month) ? "bg-white" : "bg-paper-2 text-mute"} ${d === day ? "outline-2 -outline-offset-2 outline-ink" : "hover:bg-brand-50"}`}>
                <span className="flex items-center justify-between"><b className={`grid h-5 min-w-5 place-items-center rounded-full px-1 ${d === today ? "bg-brand-600 text-white" : ""}`}>{+d.slice(8)}</b>{all && <span className="font-bold text-lime-700" aria-label="đã học xong">✓</span>}</span>
                {lesson.map((e) => <span key={e.id} className="truncate rounded bg-ink px-1 font-bold text-white max-sm:px-0 max-sm:text-center max-sm:text-[11px]">{e.time}<span className="hidden font-semibold xl:inline"> {e.t}</span></span>)}
                {due.length > 0 && <span className="truncate rounded bg-tang-100 px-1 font-semibold max-sm:px-0 max-sm:text-center max-sm:text-[11px]"><span className="sm:hidden">Nộp</span><span className="max-sm:hidden">Nộp {due.length} bài</span></span>}
                {todo > 0 && !all && !lesson.length && <span className="truncate px-1 text-brand-700 max-sm:px-0 max-sm:text-center max-sm:text-[11px]">{todo} việc</span>}
                {h && !lesson.length && <span className="truncate text-rose-500">{h.name}</span>}
              </button>
            );
          })}
        </div>
        </>}
      </section>
      <section ref={side} className="dcd" aria-live="polite">
        <h2>{day === today ? "Hôm nay, " : ""}{day === today ? DAYS[dow(day)].replace(/^./, (x) => x.toLowerCase()) : DAYS[dow(day)]} {dm(day)}{rest ? `, ${rest.name}` : ""}</h2>
        {mine.length > 0 && <ul className="space-y-2">{mine.map((e) => { const L = go(e.href); return <li key={e.id}><L href={e.href} className={`block rounded-xl px-3.5 py-2.5 text-sm hover:underline ${e.kind === "hoc" ? "bg-ink text-white" : "bg-tang-100"}`}><b>{e.kind === "hoc" ? `Buổi học ${e.time}` : e.done ? "Đã nộp" : `Hạn nộp ${e.time}`}</b><span className="block">{e.t}</span>{e.sub && <span className="block opacity-75">{e.sub}</span>}</L></li>; })}</ul>}
        {study.length > 0 && <div className={mine.length ? "mt-4" : ""}>
          <h3 className="text-sm font-bold">{plan}, khoảng {sum} phút</h3>
          <ul className="mt-1 divide-y divide-line">{study.map((x) => <li key={x.t} className="flex items-baseline gap-2.5 py-2 text-sm"><span className={`w-16 shrink-0 text-xs font-bold ${x.done ? "text-lime-700" : "text-mute"}`}>{x.done ? "✓ Xong" : x.more ? "Làm thêm" : KIND[x.k]}</span><a href={x.href} className={`min-w-0 flex-1 font-semibold hover:underline ${x.done ? "text-mute" : "text-brand-700"}`}>{x.done || x.more ? x.t : bare(x.t)}</a><span className="shrink-0 text-xs text-mute">{x.min} phút</span></li>)}</ul>
        </div>}
        {!mine.length && !study.length && <p>{rest ? "Ngày nghỉ." : "Không có buổi học hay bài đến hạn."}</p>}
        {coming && <p className="mt-4 border-t border-line pt-3 text-sm"><button type="button" className="font-bold text-brand-700 underline" onClick={() => pick(coming.date)}>Buổi học kế tiếp</button>: {DAYS[dow(coming.date)]} {dm(coming.date)}, {coming.time}</p>}
      </section>
    </div>
  );
}
