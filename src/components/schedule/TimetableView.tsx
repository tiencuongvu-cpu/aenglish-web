"use client";

/**
 * The class timetable on screen (Vu, 2 Jan 2027): a month calendar on the left and, on the right, everything about the
 * lesson you tap: what happens in class, the homework with its dates, where to read in the books and more practice.
 * Students, teachers and the admin see the same calendar; a lead teacher also gets the buttons that change it.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { deleteSession } from "@/app/teacher/schedule-actions";
import { editLesson, pushLessons } from "@/app/teacher/timetable-actions";
import { DayItems } from "@/components/schedule/DayByDay";
import { plansByClass } from "@/lib/course/day-plan";
import { dayText, lessonKey } from "@/lib/course/timetable";
import type { TimetableLesson } from "@/lib/course/timetable-data";
import { HOLIDAYS, holidaysBetween } from "@/lib/holidays";
import { addDays, vnToday, weekdayMon0 } from "@/lib/schedule";
import { useBusy } from "@/lib/use-action";

export type Due = { id: string; date: string; title: string; href: string; done?: boolean };
type Msg = { ok?: string; error?: string };

const monthName = (m: string) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "long", year: "numeric" }).format(new Date(`${m}-01T00:00:00Z`));
const addMonth = (m: string, n: number) => {
  const d = new Date(`${m}-01T00:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + n);
  return d.toISOString().slice(0, 7);
};
const shortTitle = (l: TimetableLesson) => (l.unit ? l.unit.replace(/: .*/, "") : l.topic || "Lesson");
const ended = (l: TimetableLesson, now: number) => Date.parse(l.starts) + l.minutes * 60_000 < now;

/** Colours tell classes apart when there are several. */
const TONES = ["bg-brand-100 border-brand-600", "bg-tang-100 border-tang-600", "bg-lime-100 border-lime-700", "bg-sky-100 border-sky-700", "bg-lilac-100 border-ink-2", "bg-butter-100 border-ink"];

export default function TimetableView({ lessons, now, dues = [], planFor, teacher = false }: { lessons: TimetableLesson[]; now: number; dues?: Due[]; /** The class a lead teacher may change here. */ planFor?: string; teacher?: boolean }) {
  const today = vnToday(now);
  const next = lessons.find((l) => !ended(l, now)) ?? lessons[lessons.length - 1];
  const [month, setMonth] = useState((next?.date ?? today).slice(0, 7));
  const [day, setDay] = useState(next?.date ?? today);
  const [msg, setMsg] = useState<Msg>({}); // here, not in the lesson's card, which goes with the lesson to its new day
  const classes = [...new Map(lessons.map((l) => [l.classId, l.className]))];
  const tone = (id: string) => TONES[classes.findIndex(([c]) => c === id) % TONES.length];
  const many = classes.length > 1;
  const [by, dueBy] = useMemo(() => {
    const a = new Map<string, TimetableLesson[]>();
    for (const l of lessons) a.set(l.date, [...(a.get(l.date) ?? []), l]);
    const b = new Map<string, Due[]>();
    for (const d of dues) b.set(d.date, [...(b.get(d.date) ?? []), d]);
    return [a, b];
  }, [lessons, dues]);

  const first = `${month}-01`;
  const start = addDays(first, -weekdayMon0(first));
  const last = addDays(`${addMonth(month, 1)}-01`, -1);
  const cells = Array.from({ length: Math.ceil((weekdayMon0(first) + Number(last.slice(8))) / 7) * 7 }, (_, i) => addDays(start, i));
  const open = by.get(day) ?? [];
  const work = dueBy.get(day) ?? [];
  const off = holidaysBetween(day, day);
  // What a student does on this day, in each class with a course; the class itself has its own card above.
  const plans = useMemo(() => plansByClass(lessons.filter((l) => l.work)), [lessons]);
  const study = plans.flatMap((p) => { const items = p.days.find((d) => d.date === day)?.items.filter((i) => i.kind !== "class") ?? []; return items.length ? [{ name: p.name, items }] : []; });

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] [&>*]:min-w-0" data-timetable>
      <section className="card space-y-3 lg:self-start" aria-label="Calendar">
        <div className="flex items-center justify-between gap-2">
          <h2 className="h2" aria-live="polite">{monthName(month)}</h2>
          <div className="flex gap-1.5">
            <button type="button" className="chip" aria-label="Month before" onClick={() => setMonth(addMonth(month, -1))}>←</button>
            <button type="button" className="chip" onClick={() => { setMonth(today.slice(0, 7)); setDay(today); }}>Today</button>
            <button type="button" className="chip" aria-label="Next month" onClick={() => setMonth(addMonth(month, 1))}>→</button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-mute" aria-hidden="true">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d}>{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((d) => {
            const ls = by.get(d) ?? [];
            const du = dueBy.get(d) ?? [];
            const hol = holidaysBetween(d, d).find((h) => h.usual);
            const on = d === day;
            return (
              <button
                key={d}
                type="button"
                onClick={() => { setDay(d); setMsg({}); }}
                aria-pressed={on}
                aria-label={`${dayText(d)}${ls.length ? `: ${ls.map((l) => `${l.time} ${many ? l.className : shortTitle(l)}`).join(", ")}` : ""}${du.length ? `, ${du.length} due` : ""}${hol ? `, ${hol.name}` : ""}`}
                data-day={d}
                className={`flex min-h-14 min-w-0 flex-col gap-0.5 rounded-lg border p-0.5 text-left align-top sm:p-1 transition hover:border-ink sm:min-h-[4.5rem] ${on ? "border-ink ring-2 ring-ink/20" : "border-line"} ${d.slice(0, 7) !== month ? "opacity-45" : ""} ${hol ? "bg-rose-100/60" : "bg-white"}`}
              >
                <span className={`flex items-center justify-between text-xs font-bold ${d === today ? "text-brand-700" : "text-ink-2"}`}>
                  <span className={d === today ? "rounded-full bg-brand-600 px-1.5 text-white" : ""}>{Number(d.slice(8))}</span>
                  {du.length > 0 && <span className={`h-2 w-2 rounded-full ${du.every((x) => x.done) ? "bg-lime-500" : "bg-tang-500"}`} title={`${du.length} due`} />}
                </span>
                {ls.slice(0, 2).map((l) => (
                  <span key={l.id} className={`block truncate rounded border-l-2 px-0.5 text-[10px] leading-4 font-bold sm:border-l-4 sm:px-1 sm:text-[11px] ${tone(l.classId)} ${ended(l, now) ? "opacity-60" : ""}`}>
                    {l.time}
                    <span className="hidden truncate font-semibold sm:block">{many ? l.className : shortTitle(l)}</span>
                  </span>
                ))}
                {ls.length > 2 && <span className="text-[10px] font-bold text-mute">+{ls.length - 2}</span>}
                {hol && !ls.length && <span className="hidden truncate text-[10px] font-semibold text-rose-500 sm:block">{hol.name}</span>}
              </button>
            );
          })}
        </div>
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-mute">
          {many && classes.map(([id, name]) => <span key={id} className="flex items-center gap-1.5"><span className={`h-3 w-3 rounded border-l-4 ${tone(id)}`} />{name}</span>)}
          {dues.length > 0 && <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-tang-500" />homework due</span>}
          <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded border border-line bg-rose-100" />public holiday</span>
        </p>
      </section>

      <div className="dash-scroll space-y-3" style={{ "--scroll": "calc(100dvh - 225px)" } as React.CSSProperties} data-day-panel>
        {(msg.ok || msg.error) && <p role="status" className={`rounded-xl p-3 text-sm font-semibold ${msg.error ? "bg-rose-100" : "bg-lime-100"}`}>{msg.error ?? msg.ok}</p>}
        {open.map((l) => <LessonPanel key={`${l.id}-${l.starts}`} tell={setMsg} l={l} now={now} many={many} teacher={teacher} plan={planFor === l.classId} />)}
        {!open.length && (
          <section className="card space-y-2">
            <h3 className="font-bold">{dayText(day)}: no class</h3>
            {off.map((h) => <p key={h.id} className="text-sm font-semibold text-rose-500">{h.name}</p>)}
            {next && next.date !== day && !ended(next, now) && (
              <button type="button" className="text-sm font-bold text-brand-700 underline" onClick={() => { setDay(next.date); setMonth(next.date.slice(0, 7)); }}>Go to the next lesson: {dayText(next.date)}, {next.time}</button>
            )}
          </section>
        )}
        {study.map((p) => (
          <section key={p.name} className="card space-y-2" data-day-study>
            <h3 className="font-bold">{teacher ? "Students' plan" : "Your plan"} for {dayText(day)}{plans.length > 1 ? `: ${p.name}` : ""}</h3>
            <DayItems items={p.items} />
          </section>
        ))}
        {work.length > 0 && (
          <section className="card space-y-2">
            <h3 className="font-bold">Due on {dayText(day)}</h3>
            <ul className="space-y-1 text-sm">
              {work.map((w) => <li key={w.id}>{w.done ? "✓ " : ""}<Link href={w.href} prefetch={false} className="font-bold text-brand-700 underline">{w.title}</Link></li>)}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

function Links({ title, list }: { title: string; list: { label: string; href: string }[] }) {
  if (!list.length) return null;
  return (
    <div>
      <h4 className="text-sm font-bold">{title}</h4>
      <ul className="mt-0.5 space-y-1 text-sm">
        {list.map((r) => <li key={r.href} className="leading-5"><Link href={r.href} prefetch={false} className="font-semibold text-brand-700 underline-offset-2 hover:underline">{r.label}</Link></li>)}
      </ul>
    </div>
  );
}

function LessonPanel({ l, now, many, teacher, plan, tell }: { tell: (m: Msg) => void; l: TimetableLesson; now: number; many: boolean; teacher: boolean; plan: boolean }) {
  const over = ended(l, now);
  const room = l.place && !/^https?:/.test(l.place) ? l.place : null;
  return (
    <section className="card space-y-3" data-lesson-panel={l.id}>
      <div>
        <p className="text-xs font-bold text-mute">
          {dayText(l.date)} · {l.time} · {l.minutes} min{room ? ` · ${room}` : ""}{many ? ` · ${l.className}` : ""}{over ? " · finished" : ""}
        </p>
        <h3 className="mt-0.5 font-display text-xl leading-6 font-bold">{l.unit ?? l.topic ?? "Class lesson"}</h3>
        {l.title && <p className="text-sm font-semibold text-ink-2">Lesson {l.no} of {l.total} · {l.title}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        <Link href={`/lesson/${l.id}`} className="btn-soft">Lesson page: notes, files, join</Link>
        {teacher && !plan && <Link href={`/teacher/classes/${l.classId}/schedule`} className="btn-ghost">Class timetable</Link>}
      </div>
      {l.inClass && (
        <details open={teacher}>
          <summary className="cursor-pointer text-sm font-bold">In class</summary>
          <ul className="mt-1 list-disc pl-5 text-sm text-ink-2">{l.inClass.map((t) => <li key={t}>{t}</li>)}</ul>
        </details>
      )}
      <Links title="Before class" list={l.work?.before ?? []} />
      {!!l.homework?.length && (
        <div>
          <h4 className="text-sm font-bold">Homework after this lesson</h4>
          <ul className="mt-0.5 space-y-1.5 text-sm">
            {l.homework.map((h, i) => (
              <li key={i}>
                {h.date && <span className="mr-1.5 font-bold text-tang-600">{dayText(h.date)}</span>}
                <b>{h.title}</b> <span className="text-mute">({h.minutes} min)</span>
                <span className="block text-ink-2">{h.tasks.join("; ")}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Links title="Read in the books" list={l.work?.read ?? []} />
      <Links title="Do more" list={l.work?.more ?? []} />
      {plan && <LessonTools l={l} now={now} tell={tell} />}
    </section>
  );
}

/** Move, push back or remove one lesson. */
function LessonTools({ l, now, tell }: { tell: (m: Msg) => void; l: TimetableLesson; now: number }) {
  const router = useRouter();
  const [busy, run] = useBusy();
  const [ask, setAsk] = useState<"" | "edit" | "push" | "remove">("");
  const own = !l.no;
  const [f, setF] = useState({ date: l.date, time: l.time, minutes: l.minutes, place: l.place ?? "", topic: l.topic ?? "" });
  const go = (job: () => Promise<Msg>) =>
    run(async () => {
      const r = await job();
      tell(r);
      if (r.ok) {
        setAsk("");
        router.refresh();
      }
    });
  return (
    <div className="space-y-2 border-t border-line pt-3" data-lesson-tools>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="chip" aria-expanded={ask === "edit"} onClick={() => setAsk(ask === "edit" ? "" : "edit")}>✏️ Change this lesson</button>
        {Date.parse(l.starts) > now - 2 * 86_400_000 && <button type="button" className="chip" aria-expanded={ask === "push"} onClick={() => setAsk(ask === "push" ? "" : "push")}>⏭ No class this day</button>}
        {own && <button type="button" className="chip text-rose-500" aria-expanded={ask === "remove"} onClick={() => setAsk(ask === "remove" ? "" : "remove")}>Remove</button>}
      </div>
      {ask === "edit" && (
        <form className="grid grid-cols-2 gap-2 rounded-xl bg-paper p-3 sm:grid-cols-4" onSubmit={(e) => { e.preventDefault(); go(() => editLesson(l.classId, l.id, f)); }}>
          <label className="col-span-2 sm:col-span-2"><span className="label">Date</span><input type="date" required className="input" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
          <label><span className="label">Start</span><input type="time" required className="input" value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })} /></label>
          <label><span className="label">Minutes</span><input type="number" min={15} max={300} required className="input" value={f.minutes} onChange={(e) => setF({ ...f, minutes: Number(e.target.value) })} /></label>
          {own && <label className="col-span-full"><span className="label">Topic</span><input className="input" maxLength={200} value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })} placeholder={lessonKey(l.topic) || "e.g. Writing Task 1: line graphs"} /></label>}
          <label className="col-span-full"><span className="label">Room or meeting link</span><input className="input" maxLength={300} value={f.place} onChange={(e) => setF({ ...f, place: e.target.value })} placeholder="Empty = the class's own link" /></label>
          <button className="btn btn-accent col-span-full justify-self-start" disabled={busy}>{busy ? "Saving…" : "Save"}</button>
        </form>
      )}
      {ask === "push" && (
        <div className="space-y-2 rounded-xl bg-butter-100 p-3 text-sm">
          <p>This lesson and every later one move to the next class day. Nothing is skipped, homework dates follow, and public holidays stay free.</p>
          <button type="button" className="btn btn-accent" disabled={busy} onClick={() => go(() => pushLessons(l.classId, l.id, HOLIDAYS.filter((h) => h.usual)))}>{busy ? "Moving…" : "Move the lessons"}</button>
        </div>
      )}
      {ask === "remove" && (
        <div className="space-y-2 rounded-xl bg-rose-100 p-3 text-sm">
          <p>Remove this lesson? Its register, notes and files go with it.</p>
          <button type="button" className="btn-danger" disabled={busy} onClick={() => go(() => deleteSession(l.classId, l.id))}>{busy ? "Removing…" : "Remove the lesson"}</button>
        </div>
      )}
    </div>
  );
}
