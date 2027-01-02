"use client";

/** "Make the timetable": first day + class days = every lesson of the course on the calendar, seen here before it is saved. */
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { clearTimetable, makeTimetable } from "@/app/teacher/timetable-actions";
import { classDates, cleanBreaks, cleanSlots, DAY_NAMES, dayText, dayYear, numbered, type Break, type PlanLesson, type Slot } from "@/lib/course/timetable";
import { HOLIDAYS } from "@/lib/holidays";
import { addDays } from "@/lib/schedule";
import { stateLabel, useBusy } from "@/lib/use-action";

export type MakerStart = { start: string; slots: Slot[]; minutes: number; from: number; count: number; place: string };

export default function TimetableMaker({
  classId, courseName, waiting, lessons, taught, coming, init,
}: {
  classId: string;
  /** Null: a class without a course gets numbered lessons. */
  courseName: string | null;
  /** The course a teacher asked for, while the school has not confirmed it. */
  waiting?: string | null;
  lessons: PlanLesson[];
  /** Topics of the lessons that are over: they keep their dates. */
  taught: string[];
  /** Coming lessons on the timetable now. */
  coming: number;
  init: MakerStart;
}) {
  const router = useRouter();
  const [busy, run, done] = useBusy();
  const [clearing, runClear] = useBusy();
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const [start, setStart] = useState(init.start);
  const [slots, setSlots] = useState<Slot[]>(init.slots);
  const [minutes, setMinutes] = useState(init.minutes);
  const [from, setFrom] = useState(init.from);
  const [count, setCount] = useState(init.count);
  const [place, setPlace] = useState(init.place);
  const [off, setOff] = useState<Set<string>>(() => new Set(HOLIDAYS.filter((h) => h.usual).map((h) => h.id)));
  const [extra, setExtra] = useState<Break[]>([]);
  const [homework, setHomework] = useState(true);
  const [sheets, setSheets] = useState(true);
  const [sure, setSure] = useState(false);

  const plan = useMemo(() => (courseName ? lessons : Array.from({ length: Math.max(1, Math.min(120, count || 1)) }, (_, i) => ({ topic: numbered(i + 1), minutes }))), [courseName, lessons, count, minutes]);
  const over = useMemo(() => new Set(taught), [taught]);
  const todo = useMemo(() => plan.slice(from - 1).filter((l) => !over.has(l.topic)), [plan, from, over]);
  const breaks = useMemo(() => [...HOLIDAYS.filter((h) => off.has(h.id)).map(({ from, to, name }) => ({ from, to, name })), ...extra.filter((b) => b.from && b.to)], [off, extra]);
  const good = cleanSlots(slots);
  const okBreaks = cleanBreaks(breaks);
  const view = useMemo(() => (good && okBreaks && /^\d{4}-\d{2}-\d{2}$/.test(start) ? classDates(todo.length, start, good, okBreaks) : null), [good, okBreaks, start, todo.length]);
  const end = view?.dates[view.dates.length - 1]?.date;
  const near = end ? HOLIDAYS.filter((h) => h.to >= start && h.from <= addDays(end, 14)) : [];
  const toggle = (d: number) => {
    const has = slots.find((s) => s.day === d);
    setSlots(has ? slots.filter((s) => s.day !== d) : [...slots, { day: d, time: slots[slots.length - 1]?.time ?? "18:00" }].sort((a, b) => a.day - b.day));
  };

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] [&>*]:min-w-0" data-timetable-maker>
      <form
        className="card space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          // The first timetable adds the calendar in front of this part: stay here, so the answer is read.
          if (location.hash !== "#plan") {
            history.replaceState(history.state, "", "#plan");
            window.dispatchEvent(new Event("hashchange"));
          }
          run(async () => {
            const r = await makeTimetable(classId, { start, slots, breaks, minutes, from, count, place, homework: !!courseName && homework, sheets });
            setMsg(r);
            if (r.ok) router.refresh();
          });
        }}
      >
        <div>
          <h2 className="h2">{coming ? "Change the class days" : "Make the timetable"}</h2>
          <p className="mt-1 text-sm text-mute">
            {courseName ? <>Choose the first day and the class days: all lessons of <b>{courseName}</b> get a date, with their homework and reading.</> : <>Choose the first day and the class days. This class has no course{waiting ? <> yet (<b>{waiting}</b> is waiting for the school to confirm)</> : null}, so its lessons are numbered and you can name each one.{waiting ? " When the course is confirmed, make the timetable again and the lessons take the course's topics." : ""}</>}
            {coming ? " Lessons that are over keep their dates; the coming ones move, with their notes and homework." : " It is optional: without one, nothing changes for the class."}
          </p>
        </div>
        <div>
          <span className="label">Class days (Vietnam time)</span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Class days">
            {DAY_NAMES.map((n, d) => {
              const on = slots.some((s) => s.day === d);
              return <button key={n} type="button" aria-pressed={on} onClick={() => toggle(d)} className={`chip min-h-9 ${on ? "border-ink bg-ink text-white" : ""}`} data-weekday={d}>{n}</button>;
            })}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {slots.map((s) => (
              <label key={s.day} className="flex items-center gap-2 text-sm font-bold">{DAY_NAMES[s.day]}
                <input type="time" required className="input w-40 py-1" value={s.time} aria-label={`Start on ${DAY_NAMES[s.day]}`} onChange={(e) => setSlots(slots.map((x) => (x.day === s.day ? { ...x, time: e.target.value } : x)))} />
              </label>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <label><span className="label">{coming ? "From this day" : "First day"}</span><input type="date" required className="input" value={start} onChange={(e) => setStart(e.target.value)} /></label>
          <label><span className="label">Minutes a lesson</span><input type="number" min={15} max={300} required className="input" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} /></label>
          {courseName ? (
            <label className="col-span-2"><span className="label">Start with</span>
              <select className="input" value={from} onChange={(e) => setFrom(Number(e.target.value))}>
                {lessons.map((l, i) => (over.has(l.topic) ? null : <option key={l.topic} value={i + 1}>Lesson {i + 1}: {l.topic}</option>))}
              </select>
            </label>
          ) : (
            <label><span className="label">Number of lessons</span><input type="number" min={1} max={120} required className="input" value={count} onChange={(e) => setCount(Number(e.target.value))} /></label>
          )}
          <label className={courseName ? "col-span-2" : ""}><span className="label">Room (optional)</span><input className="input" maxLength={300} value={place} onChange={(e) => setPlace(e.target.value)} placeholder="e.g. Room 2. Online classes use the class link" /></label>
        </div>
        <div>
          <span className="label">No class on</span>
          <ul className="space-y-1 text-sm">
            {near.map((h) => (
              <li key={h.id}><label className="flex items-start gap-2"><input type="checkbox" className="mt-1" checked={off.has(h.id)} onChange={() => { const n = new Set(off); if (n.has(h.id)) n.delete(h.id); else n.add(h.id); setOff(n); }} /><span><b>{h.name}</b> <span className="text-mute">{h.from === h.to ? dayYear(h.from) : `${dayText(h.from)} to ${dayYear(h.to)}`}</span></span></label></li>
            ))}
            {!near.length && <li className="text-mute">No public holiday falls in this course.</li>}
            {extra.map((b, i) => (
              <li key={i} className="flex flex-wrap items-center gap-2">
                <input type="date" required className="input w-40 py-1" aria-label="First day off" value={b.from} onChange={(e) => setExtra(extra.map((x, j) => (j === i ? { ...x, from: e.target.value, to: x.to < e.target.value ? e.target.value : x.to } : x)))} /> to
                <input type="date" required className="input w-40 py-1" aria-label="Last day off" value={b.to} min={b.from} onChange={(e) => setExtra(extra.map((x, j) => (j === i ? { ...x, to: e.target.value } : x)))} />
                <button type="button" className="text-sm font-bold text-rose-500" onClick={() => setExtra(extra.filter((_, j) => j !== i))}>Remove</button>
              </li>
            ))}
          </ul>
          <button type="button" className="mt-1.5 text-sm font-bold text-brand-700 underline" onClick={() => setExtra([...extra, { from: start, to: start, name: "Break" }])}>+ Add a break</button>
        </div>
        {courseName && (
          <div className="space-y-1.5 rounded-xl bg-butter-100 p-3 text-sm">
            <label className="flex items-start gap-2"><input type="checkbox" className="mt-1" checked={homework} onChange={(e) => setHomework(e.target.checked)} /><span><b>Set the course homework</b> as tasks, on the days between your classes. It marks itself and is handed in automatically.</span></label>
            <label className="flex items-start gap-2"><input type="checkbox" className="mt-1" checked={homework && sheets} disabled={!homework} onChange={(e) => setSheets(e.target.checked)} /><span><b>Also set the Before class page and Extra practice</b> of every unit, for more reading and more exercises.</span></label>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <button className="btn btn-accent" disabled={busy || !view?.dates.length}>{stateLabel(busy, done, coming ? "Save the new days" : "Make the timetable", "Saving…", "Saved")}</button>
          {coming > 0 && !sure && <button type="button" className="text-sm font-bold text-rose-500 underline" onClick={() => setSure(true)}>Clear the coming lessons</button>}
          {sure && (
            <span className="flex flex-wrap items-center gap-2 text-sm"><b>Take {coming} coming lesson{coming === 1 ? "" : "s"} off?</b>
              <button type="button" className="btn-danger" disabled={clearing} onClick={() => runClear(async () => { const r = await clearTimetable(classId); setMsg(r); setSure(false); if (r.ok) router.refresh(); })}>{clearing ? "Clearing…" : "Yes, clear"}</button>
              <button type="button" className="chip" onClick={() => setSure(false)}>No</button>
            </span>
          )}
        </div>
        {(msg.ok || msg.error) && <p role="status" className={`text-sm font-semibold ${msg.error ? "text-rose-500" : "text-lime-700"}`}>{msg.error ?? msg.ok}{msg.ok && coming > 0 && <> <a href="#timetable" className="underline">See the calendar</a></>}</p>}
      </form>
      <section className="card space-y-3" aria-label="Preview" data-maker-preview>
        {view?.dates.length ? (
          <>
            <div>
              <h2 className="h2">{todo.length} lesson{todo.length === 1 ? "" : "s"}</h2>
              <p className="text-sm text-ink-2">From <b>{dayYear(view.dates[0].date)}</b> to <b>{dayYear(end!)}</b>, {slots.length} a week.{view.skipped.length ? ` Free: ${view.skipped.map((s) => dayText(s.date)).join(", ")}.` : ""}</p>
            </div>
            <ol className="max-h-96 overflow-y-auto lg:max-h-none dash-scroll divide-y divide-line text-sm" style={{ "--scroll": "calc(100dvh - 300px)" } as React.CSSProperties}>
              {todo.slice(0, view.dates.length).map((l, i) => (
                <li key={l.topic} className="flex gap-3 py-1.5"><span className="w-32 shrink-0 font-bold tabular-nums">{dayText(view.dates[i].date)} {view.dates[i].time}</span><span className="min-w-0">{l.topic}</span></li>
              ))}
            </ol>
          </>
        ) : (
          <p className="text-mute">{todo.length ? "Choose at least one class day to see the whole timetable here." : "Every lesson of this course is over."}</p>
        )}
      </section>
    </div>
  );
}
