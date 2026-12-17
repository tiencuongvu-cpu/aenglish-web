"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { addSessions, deleteSession, saveAttendance } from "@/app/teacher/schedule-actions";
import { stateLabel, useBusy } from "@/lib/use-action";

export type Session = { id: string; starts_at: string; minutes: number; topic: string | null; place: string | null };
export type Mark = { session_id: string; student_id: string; status: string; note: string | null; source?: string | null; joined_at?: string | null };
type Student = { id: string; full_name: string };

const STATUS = [
  ["present", "Present", "bg-lime-300"],
  ["late", "Late", "bg-butter-300"],
  ["absent", "Absent", "bg-rose-100"],
  ["excused", "Excused", "bg-sky-100"],
] as const;

const clock = (iso: string) => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

const fmt = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

function Register({ classId, s, students, marks, canEdit }: { classId: string; s: Session; students: Student[]; marks: Mark[]; canEdit: boolean }) {
  const router = useRouter();
  const [pending, start, done] = useBusy();
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const saved = new Map(marks.filter((m) => m.session_id === s.id).map((m) => [m.student_id, m]));
  const [state, setState] = useState<Record<string, { status: string; note: string }>>(() =>
    Object.fromEntries(
      students.map((st) => [st.id, { status: saved.get(st.id)?.status ?? (saved.size && [...saved.values()].every((m) => m.source === "join") ? "absent" : "present"), note: saved.get(st.id)?.note ?? "" }]),
    ),
  );
  return (
    <div className="mt-3 space-y-2">
      {![...saved.values()].some((m) => m.source !== "join") && (
        <p className="text-sm text-mute">
          {saved.size ? "Students who joined online are already marked. " : ""}Not taken yet. Everyone starts as present: change who was late or away, then save.
        </p>
      )}
      <ul className="divide-y divide-line">
        {students.map((st) => (
          <li key={st.id} className="flex flex-wrap items-center gap-2 py-2">
            <span className="min-w-36 flex-1 font-semibold">
              {st.full_name}
              {saved.get(st.id)?.source === "join" && saved.get(st.id)?.joined_at && (
                <span className="ml-2 rounded-full bg-sky-100 px-2 py-0.5 text-xs font-bold text-ink-2">joined online {clock(saved.get(st.id)!.joined_at!)}</span>
              )}
            </span>
            <div className="flex flex-wrap gap-1" role="radiogroup" aria-label={`Attendance for ${st.full_name}`}>
              {STATUS.map(([v, label, bg]) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={state[st.id]?.status === v}
                  disabled={!canEdit}
                  onClick={() => setState({ ...state, [st.id]: { ...state[st.id], status: v } })}
                  className={`rounded-full border px-3 py-1 text-sm font-bold ${state[st.id]?.status === v ? `border-ink ${bg}` : "border-line bg-white text-mute"}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <input
              className="input max-w-56 py-1 text-sm"
              placeholder="Note (optional)"
              value={state[st.id]?.note ?? ""}
              disabled={!canEdit}
              onChange={(e) => setState({ ...state, [st.id]: { ...state[st.id], note: e.target.value } })}
              aria-label={`Note for ${st.full_name}`}
            />
          </li>
        ))}
      </ul>
      {canEdit && (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="btn btn-accent"
            disabled={pending || !students.length}
            onClick={() =>
              start(async () => {
                const r = await saveAttendance(classId, s.id, students.map((st) => ({ student_id: st.id, status: state[st.id].status, note: state[st.id].note })));
                setMsg(r);
                if (r.ok) router.refresh();
              })
            }
          >
            {stateLabel(pending, done, saved.size ? "Update the register" : "Save the register", "Saving…", "Saved")}
          </button>
          {msg.ok && <span className="text-sm font-semibold text-lime-700">{msg.ok}</span>}
          {msg.error && <span className="text-sm font-semibold text-rose-500">{msg.error}</span>}
        </div>
      )}
    </div>
  );
}

export default function ClassSchedule({ classId, sessions, marks, students, canEdit, canPlan = canEdit, now }: { classId: string; sessions: Session[]; marks: Mark[]; students: Student[]; canEdit: boolean; canPlan?: boolean; now: number }) {
  const router = useRouter();
  const [pending, start, done] = useBusy();
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const today = new Date(now + 7 * 3600_000).toISOString().slice(0, 10);
  const [form, setForm] = useState({ date: today, time: "18:00", minutes: 90, topic: "", place: "", weeks: 1 });
  const upcoming = sessions.filter((s) => new Date(s.starts_at).getTime() > now).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  const past = sessions.filter((s) => new Date(s.starts_at).getTime() <= now).sort((a, b) => b.starts_at.localeCompare(a.starts_at));
  const taken = new Set(marks.filter((m) => m.source !== "join").map((m) => m.session_id));

  // Attendance rate per student over the lessons with a register.
  const rows = students.map((st) => {
    const mine = marks.filter((m) => m.student_id === st.id);
    const c = (k: string) => mine.filter((m) => m.status === k).length;
    const n = mine.length;
    return { st, present: c("present"), late: c("late"), absent: c("absent"), excused: c("excused"), rate: n ? Math.round(((c("present") + c("late")) / n) * 100) : null };
  });

  return (
    <div className="space-y-6">
      {canPlan && (
        <form
          className="card grid gap-3 sm:grid-cols-6"
          onSubmit={(e) => {
            e.preventDefault();
            start(async () => {
              const r = await addSessions(classId, form);
              setMsg(r);
              if (r.ok) {
                setForm({ ...form, topic: "" });
                router.refresh();
              }
            });
          }}
        >
          <h2 className="h2 text-2xl sm:col-span-6">Add a lesson</h2>
          <label className="sm:col-span-2"><span className="label">Date</span><input type="date" className="input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></label>
          <label className="sm:col-span-2"><span className="label">Start (Vietnam time)</span><input type="time" className="input" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} required /></label>
          <label className="sm:col-span-2"><span className="label">Minutes</span><input type="number" min={15} max={300} className="input" value={form.minutes} onChange={(e) => setForm({ ...form, minutes: Number(e.target.value) })} /></label>
          <label className="sm:col-span-3"><span className="label">Topic (optional)</span><input className="input" maxLength={200} value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} placeholder="e.g. Writing Task 1: line graphs" /></label>
          <label className="sm:col-span-3"><span className="label">Room or meeting link (optional)</span><input className="input" maxLength={300} value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })} placeholder="e.g. Room 2 or a Google Meet link" /></label>
          <label className="sm:col-span-2"><span className="label">Repeat every week for</span>
            <select className="input" value={form.weeks} onChange={(e) => setForm({ ...form, weeks: Number(e.target.value) })}>
              {[1, 2, 4, 6, 8, 10, 12, 16, 20, 24].map((n) => <option key={n} value={n}>{n === 1 ? "just this lesson" : `${n} weeks`}</option>)}
            </select>
          </label>
          <div className="flex flex-wrap items-end gap-3 sm:col-span-4">
            <button className="btn btn-accent" disabled={pending}>{stateLabel(pending, done, "Add to the timetable", "Adding…", "Added")}</button>
            {msg.ok && <span className="text-sm font-semibold text-lime-700">{msg.ok}</span>}
            {msg.error && <span className="text-sm font-semibold text-rose-500">{msg.error}</span>}
          </div>
        </form>
      )}

      <section className="card space-y-3">
        <h2 className="h2 text-2xl">Coming up</h2>
        {!upcoming.length && <p className="text-mute">No lessons on the timetable yet.</p>}
        <ul className="divide-y divide-line">
          {upcoming.slice(0, 20).map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-3 py-2">
              <span className="font-bold">{fmt(s.starts_at)}</span>
              <span className="text-sm text-mute">{s.minutes} min</span>
              {s.topic && <span className="text-sm">{s.topic}</span>}
              {s.place && <span className="text-sm text-mute">· {s.place}</span>}
              <Link href={`/lesson/${s.id}`} className="text-sm font-bold text-brand-700 underline">Lesson page</Link>
              {canPlan && (
                <button
                  type="button"
                  className="ml-auto text-sm font-semibold text-rose-500 hover:underline"
                  onClick={() => {
                    if (!confirm("Remove this lesson from the timetable?")) return;
                    start(async () => {
                      await deleteSession(classId, s.id);
                      router.refresh();
                    });
                  }}
                >
                  Remove
                </button>
              )}
            </li>
          ))}
        </ul>
        {upcoming.length > 20 && <p className="text-sm text-mute">and {upcoming.length - 20} more.</p>}
      </section>

      <section className="card space-y-3">
        <h2 className="h2 text-2xl">Registers</h2>
        {!past.length && <p className="text-mute">Registers appear here once a lesson has started.</p>}
        <ul className="space-y-2">
          {past.slice(0, 30).map((s, i) => (
            <li key={s.id} className="rounded-2xl border border-line bg-white p-3">
              <details open={i === 0 && !taken.has(s.id)}>
                <summary className="flex cursor-pointer flex-wrap items-center gap-3">
                  <span className="font-bold">{fmt(s.starts_at)}</span>
                  {s.topic && <span className="text-sm">{s.topic}</span>}
                  <span className={`badge ${taken.has(s.id) ? "bg-lime-300" : "bg-tang-400"}`}>{taken.has(s.id) ? "taken" : "to take"}</span>
                  <Link href={`/lesson/${s.id}`} className="text-sm font-bold text-brand-700 underline">Notes and files</Link>
                </summary>
                <Register classId={classId} s={s} students={students} marks={marks} canEdit={canEdit} />
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section className="card space-y-3">
        <h2 className="h2 text-2xl">Attendance so far</h2>
        {!marks.length ? (
          <p className="text-mute">Take a register to see each student&apos;s attendance here.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-mute"><th className="py-2 pr-3">Student</th><th className="pr-3">Present</th><th className="pr-3">Late</th><th className="pr-3">Absent</th><th className="pr-3">Excused</th><th>Attendance</th></tr></thead>
              <tbody className="divide-y divide-line">
                {rows.map((r) => (
                  <tr key={r.st.id}>
                    <td className="py-2 pr-3 font-semibold">{r.st.full_name}</td>
                    <td className="pr-3">{r.present}</td>
                    <td className="pr-3">{r.late}</td>
                    <td className={`pr-3 ${r.absent ? "font-bold text-rose-500" : ""}`}>{r.absent}</td>
                    <td className="pr-3">{r.excused}</td>
                    <td className="font-bold">{r.rate == null ? "–" : `${r.rate}%`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
