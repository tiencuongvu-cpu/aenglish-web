import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import FillAll from "@/components/assess/FillAll";
import { matchLessons } from "@/lib/course/timetable-data";
import { requireRole } from "@/lib/auth";
import { CAN_DO, formView, ratingSummary, tableMissing, type EntryRow } from "@/lib/assessment-entries";
import { classRole } from "@/lib/class-access";
import { SCALE, courseSessions, stageForms } from "@/lib/course/assessment";
import { courseOfLevel } from "@/lib/course/catalogue";
import { saveAssessments } from "@/app/teacher/assess-actions";

export const metadata = { title: "Assessment forms", robots: { index: false } };
export const dynamic = "force-dynamic";

const ATT: Record<string, string> = { present: "Present", late: "Late", absent: "Absent", excused: "Excused" };
const vnDay = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Ho_Chi_Minh" });

export default async function AssessPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ form?: string; session?: string; saved?: string }>;
}) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { supabase, profile } = await requireRole("teacher");
  const [{ data: cls }, role] = await Promise.all([
    supabase.from("classes").select("id, name, course").eq("id", id).maybeSingle(),
    classRole(supabase, id),
  ]);
  if (!cls || !role) notFound();
  const level = (cls.course as string | null) ?? null;
  const course = level ? courseOfLevel(level) : null;

  const head = (title: string, sub: string) => (
    <div>
      <Link href={`/teacher/classes/${id}`} className="text-sm font-bold text-brand-600 hover:underline">← {cls.name}</Link>
      <h1 className="h1 mt-2">{title}</h1>
      <p className="mt-1 text-mute">{sub}</p>
    </div>
  );

  if (!level || !course) {
    return (
      <>
        <AppHeader name={profile.full_name} role={profile.role} />
        <main className="container-x space-y-6 py-8">
          {head("Assessment forms", "The forms follow the course plan, so this class needs a course first.")}
          <p className="card">Choose the class&apos;s course on the class page, then the forms appear here.</p>
        </main>
      </>
    );
  }

  const [{ data: members }, entriesRes, { data: lessons }] = await Promise.all([
    supabase.from("class_members").select("profiles(id, full_name)").eq("class_id", id),
    supabase.from("assessment_entries").select("*").eq("class_id", id),
    supabase.from("class_sessions").select("id, starts_at, topic").eq("class_id", id).order("starts_at"),
  ]);
  const students = (members ?? [])
    .map((m) => m.profiles as unknown as { id: string; full_name: string } | null)
    .filter((p): p is { id: string; full_name: string } => !!p)
    .sort((a, b) => a.full_name.localeCompare(b.full_name, "vi"));
  const missing = tableMissing(entriesRes.error);
  const entries = ((entriesRes.data ?? []) as EntryRow[]);
  const done = (formId: string) => entries.filter((e) => e.form_id === formId).length;
  const classLessons = (lessons ?? []) as { id: string; starts_at: string; topic: string | null }[];
  // Course lesson number -> the class lesson that teaches it.
  const lessonNo = new Map([...matchLessons(level, classLessons)].map(([sid, k]) => [k.no, classLessons.find((l) => l.id === sid)!]));
  const plan = courseSessions(level);

  const off = missing ? (
    <p className="rounded-2xl bg-butter-100 p-4 font-semibold">
      The forms are ready but not switched on yet: they need database update 032. Ask the site owner to run it. You can already read every form below.
    </p>
  ) : null;

  const form = sp.form ? formView(sp.form) : null;
  if (sp.form && (!form || form.level !== level)) notFound();

  // ---------- The list of forms ----------
  if (!form) {
    const stages = stageForms(level);
    return (
      <>
        <AppHeader name={profile.full_name} role={profile.role} />
        <main className="container-x space-y-6 py-8">
          {head("Assessment forms", `${course.name}: a quick form after each lesson and a fuller one at the end of each unit, at the reviews and at the end of the course. Students and parents see what you share.`)}
          {off}
          <section className="card space-y-3">
            <h2 className="h2 text-2xl">The scale on every form</h2>
            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              {SCALE.map((s) => (
                <li key={s.score}><strong>{s.score} {s.label}:</strong> {s.means}</li>
              ))}
            </ul>
          </section>
          <section className="card space-y-3">
            <h2 className="h2 text-2xl">Unit, review and final forms</h2>
            <ul className="divide-y divide-line">
              {stages.map((f) => (
                <li key={f.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <span><strong>{f.title}</strong> <span className="text-sm text-mute">· week {f.week.join(", ")}</span></span>
                  <Link href={`?form=${encodeURIComponent(f.id)}`} className="btn-soft text-sm">
                    {done(f.id) ? `${done(f.id)} of ${students.length} filled in` : "Fill in"}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className="card space-y-3">
            <h2 className="h2 text-2xl">Lesson forms</h2>
            <p className="text-sm text-mute">Each lesson on the timetable uses the form of its course lesson.</p>
            <ul className="divide-y divide-line">
              {plan.filter((s) => s.form).map((s) => {
                const lesson = lessonNo.get(s.no);
                const q = new URLSearchParams({ form: s.form!.id });
                if (lesson) q.set("session", lesson.id);
                return (
                  <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                    <span>
                      <strong>Lesson {s.no}:</strong> {s.title}
                      <span className="text-sm text-mute"> · week {s.week}{lesson ? ` · ${vnDay(lesson.starts_at)}` : ""}</span>
                    </span>
                    <Link href={`?${q}`} className="btn-ghost text-sm">
                      {done(s.form!.id) ? `${done(s.form!.id)} of ${students.length}` : "Fill in"}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </main>
      </>
    );
  }

  // ---------- One form, for the whole class ----------
  const sessionId = sp.session && /^[0-9a-f-]{36}$/i.test(sp.session) ? sp.session : "";
  const [{ data: att }, { data: tasks }] = await Promise.all([
    sessionId ? supabase.from("attendance").select("student_id, status").eq("session_id", sessionId) : Promise.resolve({ data: [] }),
    supabase.from("assignments").select("id, due_at").eq("class_id", id),
  ]);
  const dueIds = ((tasks ?? []) as { id: string; due_at: string | null }[]).filter((t) => !t.due_at || new Date(t.due_at).getTime() < Date.now()).map((t) => t.id);
  const { data: subs } = dueIds.length
    ? await supabase.from("submissions").select("student_id, assignment_id, submitted_at").in("assignment_id", dueIds)
    : { data: [] };
  const handedIn = (sid: string) => ((subs ?? []) as { student_id: string; submitted_at: string | null }[]).filter((s) => s.student_id === sid && s.submitted_at).length;
  const attOf = (sid: string) => ((att ?? []) as { student_id: string; status: string }[]).find((a) => a.student_id === sid)?.status;
  const mine = new Map(entries.filter((e) => e.form_id === form.id).map((e) => [e.student_id, e]));
  const formEl = "assess-form";

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-8">
        {head(`${form.stageLabel}: ${form.title}`, `${course.name}. Rate each student on the scale, add a line if it helps, and save once for the whole class.`)}
        {off}
        {sp.saved && <p className="rounded-2xl bg-lime-100 p-3 font-semibold">Saved {sp.saved} student{sp.saved === "1" ? "" : "s"}. Students and parents see what you shared on their dashboards.</p>}

        <details className="card">
          <summary className="cursor-pointer font-bold">What each rating means on this form ({form.criteria.length})</summary>
          <ol className="mt-3 space-y-3 text-sm">
            {form.criteria.map((c) => (
              <li key={c.id}>
                <p className="font-semibold">{c.section ? `${c.section}: ` : ""}{c.label} <span className="font-normal text-mute">({c.ref})</span></p>
                <p><strong>Developing:</strong> {c.developing}</p>
                <p><strong>Met:</strong> {c.met}</p>
                <p><strong>Above:</strong> {c.above}</p>
                <p className="text-mute">Evidence: {c.evidence}</p>
              </li>
            ))}
          </ol>
          {form.exit && <p className="mt-3 text-sm"><strong>2-minute exit check:</strong> {form.exit}</p>}
          {form.target && <p className="mt-3 text-sm"><strong>Target:</strong> {form.target}</p>}
        </details>

        {students.length === 0 ? (
          <p className="card">This class has no students yet.</p>
        ) : (
          <form id={formEl} action={saveAssessments} className="space-y-4">
            <input type="hidden" name="class_id" value={id} />
            <input type="hidden" name="form_id" value={form.id} />
            <input type="hidden" name="session_id" value={sessionId} />
            <FillAll formId={formEl} />
            {students.map((s) => {
              const e = mine.get(s.id);
              const a = attOf(s.id);
              return (
                <fieldset key={s.id} className="card space-y-3" disabled={missing}>
                  <legend className="sr-only">{s.full_name}</legend>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-xl font-bold">{s.full_name}</p>
                    <div className="flex flex-wrap gap-1 text-xs">
                      {sessionId && <span className="chip bg-white">{a ? ATT[a] ?? a : "Register not taken"}</span>}
                      <span className="chip bg-white">Homework handed in: {handedIn(s.id)} of {dueIds.length}</span>
                      {e && <span className="chip bg-lime-100">Saved {vnDay(e.updated_at)}: {ratingSummary(e.ratings) || "comment only"}</span>}
                    </div>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {form.criteria.map((c) => (
                      <label key={c.id} className="flex items-center justify-between gap-2 rounded-xl border-2 border-line bg-white px-3 py-2 text-sm">
                        <span>{c.section ? <span className="text-mute">{c.section} · </span> : null}{c.label}</span>
                        <select name={`r:${s.id}:${c.id}`} defaultValue={e?.ratings?.[c.id] ? String(e.ratings[c.id]) : ""} data-rating className="input min-h-9 w-36 py-1 text-sm">
                          <option value="">–</option>
                          {SCALE.map((x) => (
                            <option key={x.score} value={x.score}>{x.score} {x.label}</option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                  {form.canDo.length > 0 && (
                    <div className="space-y-1">
                      <p className="text-sm font-bold">Can do</p>
                      {form.canDo.map((line, i) => (
                        <label key={i} className="flex items-center justify-between gap-2 text-sm">
                          <span>{line}</span>
                          <select name={`cd:${s.id}:${i}`} defaultValue={e?.can_do?.[line.slice(0, 200)] ?? ""} className="input min-h-9 w-28 py-1 text-sm">
                            <option value="">–</option>
                            {CAN_DO.map((v) => (
                              <option key={v} value={v}>{v[0].toUpperCase() + v.slice(1)}</option>
                            ))}
                          </select>
                        </label>
                      ))}
                    </div>
                  )}
                  {(form.overall || form.next.length > 0) && (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {form.overall && (
                        <label className="label text-sm">
                          {form.overall.label}
                          <select name={`o:${s.id}`} defaultValue={e?.overall ?? ""} className="input mt-1">
                            <option value="">–</option>
                            {form.overall.options.map((o) => <option key={o}>{o}</option>)}
                          </select>
                        </label>
                      )}
                      {form.next.length > 0 && (
                        <label className="label text-sm">
                          Next step
                          <select name={`n:${s.id}`} defaultValue={e?.next_step ?? ""} className="input mt-1">
                            <option value="">–</option>
                            {form.next.map((o) => <option key={o}>{o}</option>)}
                          </select>
                        </label>
                      )}
                    </div>
                  )}
                  <label className="label text-sm">
                    Comment <span className="font-normal text-mute">({form.comment})</span>
                    <input name={`c:${s.id}`} defaultValue={e?.comment ?? ""} maxLength={2000} className="input mt-1" />
                  </label>
                  <label className="flex items-center gap-2 text-xs text-mute">
                    <input type="checkbox" name={`hide:${s.id}`} value="1" defaultChecked={e ? !e.shared : false} /> Keep this one for teachers only (not shown to the student or parent)
                  </label>
                </fieldset>
              );
            })}
            <div className="sticky bottom-3 z-10 flex justify-end">
              <button className="btn btn-accent btn-lg" disabled={missing}>Save for the whole class</button>
            </div>
          </form>
        )}
        <p className="text-sm"><Link href={`/teacher/classes/${id}/assess`} className="font-bold text-brand-700 underline">All forms for this class</Link></p>
      </main>
    </>
  );
}
