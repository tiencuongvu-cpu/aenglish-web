import { createClient } from "@/lib/supabase/server";
import { loadFees } from "@/lib/fees-data";
import { billState, dmy, owed, vnd } from "@/lib/fees";
import { classesWithLink } from "@/lib/class-lesson";
import { lessonState, meetLink, OPEN_BEFORE_MIN, startsIn } from "@/lib/online-class";

const fmt = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Ho_Chi_Minh", weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

/** A student's next class lesson and their own attendance. Shows nothing until a teacher adds lessons (or before database update 015). */
export default async function NextLesson({ userId, classes }: { userId: string; classes: { id: string; name: string }[] }) {
  const supabase = await createClient();
  const none = Promise.resolve({ data: [] as never[], error: null });
  const [{ data: next }, { data: marks }, feeData] = await Promise.all([
    // The next lesson that hasn't finished yet (a lesson in progress still counts, so its Join button shows).
    classes.length ? supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place").in("class_id", classes.map((c) => c.id)).gte("starts_at", new Date(Date.now() - 5 * 3600_000).toISOString()).order("starts_at").limit(6) : none,
    classes.length ? supabase.from("attendance").select("status").eq("student_id", userId) : none,
    loadFees(supabase, { studentId: userId }),
  ]);
  type Row = { id: string; class_id: string; starts_at: string; minutes: number; topic: string | null; place: string | null };
  const s = ((next ?? []) as Row[]).find((r) => lessonState(r) !== "over");
  const online = s ? !!meetLink(s.place) || (await classesWithLink([s.class_id])).has(s.class_id) : false;
  const state = s ? lessonState(s) : null;
  const all = (marks ?? []) as { status: string }[];
  const fees = feeData.bills
    .filter((b) => owed(b, feeData.payments) > 0)
    .sort((a, b) => (a.due_date ?? a.created_at).localeCompare(b.due_date ?? b.created_at))
    .map((b) => ({ period: b.period, left: owed(b, feeData.payments), due: b.due_date ?? null, late: billState(b, feeData.payments) === "overdue" }));
  if (!s && !all.length && !fees.length) return null;
  const came = all.filter((m) => m.status === "present" || m.status === "late").length;
  const away = all.filter((m) => m.status === "absent").length;
  const cls = s ? classes.find((c) => c.id === s.class_id) : null;
  const room = s?.place && !/^https?:\/\//.test(s.place) ? s.place : null;
  const feeNote = fees.length ? (
    <p className="mt-3 rounded-2xl border border-line bg-tang-100 p-4 text-sm" data-my-fees>
      <span aria-hidden="true">💵</span> <strong>Fees to pay:</strong> {fees.map((f) => `${f.period}: ${vnd(f.left)}${f.due ? `, ${f.late ? "was due" : "due"} ${dmy(f.due)}` : ""}`).join("; ")}. Ask your teacher if this looks wrong.
    </p>
  ) : null;
  if (!s && !all.length) return feeNote;
  return (
    <>
    <div className="mt-3 grid gap-3 sm:grid-cols-[2fr_1fr]" data-next-lesson>
      <div className="rounded-2xl border border-line bg-lilac-100 p-4">
        <p className="text-xs font-bold text-mute"><span aria-hidden="true">📅</span> Next class lesson{cls ? ` · ${cls.name}` : ""}</p>
        {s ? (
          <>
            <p className="mt-1 font-display text-xl font-bold">{fmt(s.starts_at)}</p>
            <p className="mt-1 text-sm text-ink-2">
              {s.minutes} minutes{s.topic ? ` · ${s.topic}` : ""}
              {room && ` · ${room}`}
              {online && state === "soon" && ` · online, join opens ${OPEN_BEFORE_MIN} minutes before (${startsIn(s.starts_at)})`}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-2">
              {online && state === "open" && <a href={`/lesson/${s.id}/join`} className="btn btn-accent" data-join-button>🎥 Join class now</a>}
              <a href={`/lesson/${s.id}`} className="btn-soft">Lesson page: notes and files</a>
              <a href={`/lesson/notebook/${s.class_id}`} className="text-sm font-bold text-brand-700 underline">📓 Class notebook</a>
              <a href="/student?tab=timetable" className="text-sm font-bold text-brand-700 underline">🗓️ Whole timetable</a>
            </p>
          </>
        ) : (
          <p className="mt-1 text-sm text-ink-2">Your teacher has not added the next lesson yet.</p>
        )}
      </div>
      <div className="rounded-2xl border border-line bg-white p-4">
        <p className="text-xs font-bold text-mute"><span aria-hidden="true">✅</span> My attendance</p>
        {all.length ? (
          <>
            <p className="mt-1 font-display text-xl font-bold">{Math.round((came / all.length) * 100)}%</p>
            <p className="mt-1 text-sm text-ink-2">{came} of {all.length} lessons{away ? ` · missed ${away}` : ""}</p>
          </>
        ) : (
          <p className="mt-1 text-sm text-ink-2">Shows here after your first lesson.</p>
        )}
      </div>
    </div>
    {feeNote}
    </>
  );
}
