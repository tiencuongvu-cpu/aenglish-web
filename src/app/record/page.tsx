/**
 * Study record (Round 3, Vu 17 Dec 2026): one page with everything a student has done at Aenglish, ready to
 * print or save as PDF. The student opens their own; a teacher or cô An opens a student's with ?student=<id>.
 * Read only, through the signed-in user's own access (RLS), so a teacher only sees their own students.
 */
import Link from "next/link";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { LogoMark } from "@/components/Logo";
import PrintButton from "@/components/PrintButton";
import { getSessionProfile } from "@/lib/auth";
import { coursesStarted, courseTitle, statusFromRows, type Row } from "@/lib/course/certificate";
import { loadStudyStats } from "@/lib/progress/study";

export const dynamic = "force-dynamic";
export const metadata = { title: "Study record", robots: { index: false } };

const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });
const SKILLS = ["listening", "reading", "writing", "speaking"] as const;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="break-inside-avoid rounded-2xl border-2 border-ink bg-white p-5 print:rounded-none print:border">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <div className="mt-3 text-sm">{children}</div>
    </section>
  );
}

export default async function RecordPage({ searchParams }: { searchParams: Promise<{ student?: string }> }) {
  const { student: asked } = await searchParams;
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile) redirect(`/login?next=/record${asked ? `?student=${asked}` : ""}`);

  let sid = profile.id;
  let name = profile.full_name;
  if (asked && asked !== profile.id) {
    const staff = profile.role === "admin" || profile.role === "teacher";
    const { data: ok } = staff ? await supabase.rpc("teaches_student", { sid: asked }) : { data: false };
    const { data: p } = ok ? await supabase.from("profiles").select("id, full_name, role").eq("id", asked).maybeSingle() : { data: null };
    if (!p || p.role !== "student") redirect(staff ? "/teacher" : "/record");
    sid = p.id;
    name = p.full_name;
  }

  const [{ data: classRows }, { data: lessons }, { data: checks }, { data: tests }, { data: writing }, { data: speaking }, { data: subs }, { data: att }, { data: notes }, stats] = await Promise.all([
    supabase.from("class_members").select("classes(id, name, level)").eq("student_id", sid),
    supabase.from("lesson_results").select("slug, score, total, done_parts, all_parts, updated_at").eq("student_id", sid),
    supabase.from("level_checks").select("*").eq("student_id", sid).order("taken_at", { ascending: false }).limit(6),
    supabase.from("test_attempts").select("skill, band, created_at").eq("user_id", sid).order("created_at", { ascending: false }).limit(60),
    supabase.from("writing_attempts").select("task, overall, created_at").eq("user_id", sid).order("created_at", { ascending: false }).limit(60),
    supabase.from("speaking_attempts").select("overall, created_at").eq("user_id", sid).order("created_at", { ascending: false }).limit(60),
    supabase.from("submissions").select("assignment_id, submitted_at, score").eq("student_id", sid),
    supabase.from("attendance").select("status").eq("student_id", sid),
    supabase.from("student_notes").select("kind, body, author_name, created_at").eq("student_id", sid).order("created_at", { ascending: false }).limit(5),
    loadStudyStats(supabase, [sid]),
  ]);

  const classes = (classRows ?? []).map((r) => r.classes as unknown as { id: string; name: string; level: string } | null).filter((c): c is { id: string; name: string; level: string } => !!c);
  const { data: tasks } = classes.length
    ? await supabase.from("assignments").select("id, due_at, max_score").in("class_id", classes.map((c) => c.id))
    : { data: [] as { id: string; due_at: string | null; max_score: number }[] };

  const lessonRows = (lessons ?? []) as Row[];
  const courses = coursesStarted(lessonRows).map((lv) => ({ lv, st: statusFromRows(lessonRows, lv) }));
  const otherLessons = lessonRows.filter((r) => !r.slug.startsWith("course-"));

  const bandsOf = (skill: string) => {
    const rows =
      skill === "writing" ? writing ?? [] : skill === "speaking" ? speaking ?? [] : (tests ?? []).filter((t) => t.skill === skill);
    const b = rows.map((r) => Number((r as { overall?: unknown; band?: unknown }).overall ?? (r as { band?: unknown }).band)).filter((x) => Number.isFinite(x));
    return { n: b.length, latest: b[0] ?? null, best: b.length ? Math.max(...b) : null };
  };

  const now = Date.now();
  const subBy = new Map((subs ?? []).map((s) => [s.assignment_id, s]));
  const due = (tasks ?? []).filter((t) => !t.due_at || new Date(t.due_at).getTime() <= now || subBy.has(t.id));
  const handed = due.filter((t) => subBy.has(t.id));
  const onTime = handed.filter((t) => !t.due_at || new Date(subBy.get(t.id)!.submitted_at).getTime() <= new Date(t.due_at).getTime());
  const marked = handed.filter((t) => subBy.get(t.id)!.score != null);
  const avgPct = marked.length ? Math.round(marked.reduce((a, t) => a + (Number(subBy.get(t.id)!.score) / Number(t.max_score || 10)) * 100, 0) / marked.length) : null;

  const attRows = att ?? [];
  const present = attRows.filter((a) => a.status === "present" || a.status === "late").length;
  const st = stats.get(sid);

  return (
    <>
      <div className="print:hidden">
        <AppHeader name={profile.full_name} role={profile.role} />
      </div>
      <main className="container-x py-8 sm:py-10" data-study-record>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link href={sid === profile.id ? "/student?tab=progress" : `/teacher/students/${sid}`} className="text-sm font-bold text-brand-600 hover:underline">
            ← Back
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-ink-2">Print it, or choose “Save as PDF” in the print window.</p>
            <PrintButton className="btn btn-accent" />
          </div>
        </div>

        <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <div className="flex items-center gap-2">
              <LogoMark size={34} />
              <span className="font-display text-xl font-extrabold">Aenglish</span>
            </div>
            <h1 className="h1 mt-3">Study record</h1>
            <p className="mt-1 text-lg font-bold">{name}</p>
            <p className="text-sm text-mute">{classes.length ? `Class: ${classes.map((c) => c.name).join(", ")}` : "Free learner (no class yet)"}</p>
          </div>
          <p className="text-sm text-mute">Made on {day(new Date().toISOString())} · aenglish.online</p>
        </header>

        <div className="mt-6 grid gap-4 md:grid-cols-2 print:grid-cols-2">
          <Box title="Courses">
            {courses.length === 0 ? (
              <p className="text-mute">No course units done yet.</p>
            ) : (
              <ul className="space-y-2">
                {courses.map(({ lv, st: c }) => (
                  <li key={lv}>
                    <p className="font-bold">{courseTitle(lv)}</p>
                    <p>
                      Units done: {c.doneUnits} of 12 · End-of-course test: {c.test ? `${c.test.pct}%` : "not taken yet"}
                      {c.eligible && c.completedOn ? ` · Certificate earned ${day(c.completedOn)}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            {otherLessons.length > 0 && <p className="mt-2 text-mute">Also {otherLessons.length} free lesson{otherLessons.length === 1 ? "" : "s"} done in the Library.</p>}
          </Box>

          <Box title="Level checks">
            {(checks ?? []).length === 0 ? (
              <p className="text-mute">No level check taken yet.</p>
            ) : (
              <ul className="space-y-1">
                {(checks ?? []).map((c, i) => (
                  <li key={i}>
                    {day(c.taken_at)}: {c.kind === "ielts" ? `IELTS check, Band ${c.band ?? "?"}` : `General English, level ${c.level}`} ({c.score}/{c.total})
                    {c.course ? ` · suggested course: ${c.course}` : ""}
                  </li>
                ))}
              </ul>
            )}
          </Box>

          <Box title="IELTS practice bands">
            <table className="w-full">
              <thead>
                <tr className="text-left text-mute">
                  <th className="py-1">Skill</th><th className="py-1">Tries</th><th className="py-1">Latest</th><th className="py-1">Best</th>
                </tr>
              </thead>
              <tbody>
                {SKILLS.map((s) => {
                  const b = bandsOf(s);
                  return (
                    <tr key={s} className="border-t border-ink/10">
                      <td className="py-1 font-semibold">{cap(s)}</td>
                      <td className="py-1">{b.n}</td>
                      <td className="py-1">{b.latest ?? "–"}</td>
                      <td className="py-1">{b.best ?? "–"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-mute">Practice bands are estimates from the site, not official IELTS scores.</p>
          </Box>

          <Box title="Class work">
            {classes.length === 0 ? (
              <p className="text-mute">Not in a class yet.</p>
            ) : (
              <ul className="space-y-1">
                <li>Homework set so far: {due.length}</li>
                <li>Handed in: {handed.length}{due.length ? ` (${Math.round((handed.length / due.length) * 100)}%)` : ""}, on time: {onTime.length}</li>
                <li>Average mark: {avgPct == null ? "no marks yet" : `${avgPct}%`}</li>
                <li>Lessons attended: {attRows.length ? `${present} of ${attRows.length}` : "no register taken yet"}</li>
              </ul>
            )}
          </Box>

          <Box title="Study habits">
            <ul className="space-y-1">
              <li>Days studied in the last 30 days: {st?.activeDays30 ?? 0}</li>
              <li>Current streak: {st?.streak ?? 0} day{st?.streak === 1 ? "" : "s"} (best {st?.best ?? 0})</li>
              <li>Last studied: {st?.lastDay ? day(st.lastDay) : "not yet"}</li>
            </ul>
          </Box>

          <Box title="Notes from teachers">
            {(notes ?? []).length === 0 ? (
              <p className="text-mute">No notes yet.</p>
            ) : (
              <ul className="space-y-2">
                {(notes ?? []).map((n, i) => (
                  <li key={i}>
                    <span className="font-semibold">{cap(n.kind)}</span>, {n.author_name || "Teacher"}, {day(n.created_at)}: {n.body}
                  </li>
                ))}
              </ul>
            )}
          </Box>
        </div>
      </main>
    </>
  );
}
