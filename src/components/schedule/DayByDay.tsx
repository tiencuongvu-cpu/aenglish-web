"use client";

/**
 * The course day by day (Vu, 2 Jan 2027): one week on the screen, Monday to Sunday, with the class and the self-study of
 * every day. Starts on this week; the arrows and the list go to any week of the course.
 */
import Link from "next/link";
import { useMemo, useState } from "react";
import { KIND_ICON, KIND_LABEL, plansByClass, type DayItem, type DayPlan } from "@/lib/course/day-plan";
import { dayText } from "@/lib/course/timetable";
import type { TimetableLesson } from "@/lib/course/timetable-data";
import { addDays, vnToday, weekdayMon0 } from "@/lib/schedule";

const mondayOf = (d: string) => addDays(d, -weekdayMon0(d));
const TONE: Record<DayItem["kind"], string> = { class: "bg-brand-100", homework: "bg-tang-100", before: "bg-butter-100", read: "bg-sky-100", practice: "bg-lime-100", light: "bg-paper-2" };
/** "1 h 20" reads better than "80 min" on a week. */
export const howLong = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60}` : ""}`);

export function DayItems({ items }: { items: DayItem[] }) {
  return (
    <ul className="space-y-1.5 text-sm">
      {items.map((i, n) => (
        <li key={n} className={`rounded-lg p-2 leading-5 ${TONE[i.kind]}`}>
          <p className="text-[11px] font-bold text-ink-2"><span aria-hidden="true">{KIND_ICON[i.kind]}</span> {KIND_LABEL[i.kind]} · {i.time ? `${i.time}, ` : ""}{i.minutes} min</p>
          {i.href ? <Link href={i.href} prefetch={false} className="font-bold break-words underline-offset-2 hover:underline">{i.text}</Link> : <b>{i.text}</b>}
          {i.tasks && <ul className="list-disc pl-4 text-ink-2">{i.tasks.map((t) => <li key={t}>{t}</li>)}</ul>}
        </li>
      ))}
    </ul>
  );
}

export default function DayByDay({ lessons, now }: { lessons: TimetableLesson[]; now: number }) {
  const all = useMemo(() => plansByClass(lessons), [lessons]);
  const today = vnToday(now);
  const [cls, setCls] = useState(all[0]?.id);
  const plan = all.find((p) => p.id === cls) ?? all[0];
  const weeks = useMemo(() => {
    const m = new Map<string, DayPlan[]>();
    for (const d of plan?.days ?? []) m.set(mondayOf(d.date), [...(m.get(mondayOf(d.date)) ?? []), d]);
    return [...m];
  }, [plan]);
  const here = weeks.findIndex(([w]) => w === mondayOf(today));
  const start = here >= 0 ? here : weeks.length && weeks[0][0] > today ? 0 : weeks.length - 1;
  const [at, setAt] = useState<number | null>(null);
  const n = Math.max(0, Math.min(weeks.length - 1, at ?? start));
  const week = weeks[n];
  if (!week) return null;
  const total = week[1].reduce((s, d) => s + d.study, 0);
  const classes = week[1].reduce((s, d) => s + d.items.filter((i) => i.kind === "class").length, 0);
  return (
    <section className="card space-y-3" aria-label="Day by day" data-day-by-day>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="h2" aria-live="polite">Week {n + 1} of {weeks.length}{n === here ? " (this week)" : ""}</h2>
          <p className="text-sm text-mute">{dayText(week[0])} to {dayText(addDays(week[0], 6))} · {classes} class{classes === 1 ? "" : "es"} · about {howLong(total)} of self-study</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {all.length > 1 && (
            <select className="input w-auto py-1" aria-label="Class" value={plan.id} onChange={(e) => { setCls(e.target.value); setAt(null); }}>
              {all.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          )}
          <button type="button" className="chip" aria-label="Week before" disabled={n === 0} onClick={() => setAt(n - 1)}>←</button>
          <select className="input w-auto py-1" aria-label="Week" value={n} onChange={(e) => setAt(Number(e.target.value))}>
            {weeks.map(([w], i) => <option key={w} value={i}>Week {i + 1}: {dayText(w)}</option>)}
          </select>
          <button type="button" className="chip" aria-label="Next week" disabled={n === weeks.length - 1} onClick={() => setAt(n + 1)}>→</button>
        </div>
      </div>
      <div className="dash-scroll" style={{ "--scroll": "calc(100dvh - 250px)" } as React.CSSProperties}>
        <ol className="grid gap-2 lg:grid-cols-4 2xl:grid-cols-7">
          {week[1].map((d) => (
            <li key={d.date} data-plan-day={d.date} className={`min-w-0 rounded-xl border p-2 ${d.date === today ? "border-ink ring-2 ring-ink/20" : "border-line"} ${d.date < today ? "opacity-70" : ""}`}>
              <h3 className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2 text-sm font-bold">
                <span>{dayText(d.date)}{d.date === today ? " · today" : ""}</span>
                <span className="text-xs font-semibold text-mute">{howLong(d.study)}</span>
              </h3>
              {d.holiday && <p className="mb-1 text-xs font-semibold text-rose-500">{d.holiday}</p>}
              <DayItems items={d.items} />
            </li>
          ))}
        </ol>
      </div>
      <p className="text-xs text-mute">Short of time? Do the class homework first, then what you can. The plan moves by itself when a lesson moves.</p>
    </section>
  );
}
