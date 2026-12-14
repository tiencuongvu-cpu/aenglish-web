import Link from "next/link";
import LevelChip from "@/components/LevelChip";
import { requireRole } from "@/lib/auth";
import { relTime } from "@/lib/format";
import { schoolReport } from "@/lib/school-report";
import { ROLE_LABEL } from "@/lib/class-access";

export const metadata = { title: "Report on all classes" };

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : null);

/** The admin's report across every class: hand-ins, marking, scores and quiet students, with links into each class. */
export default async function SchoolReportPage() {
  const { supabase } = await requireRole("admin");
  const { classes } = await schoolReport(supabase);
  const sum = (k: "students" | "tasks30" | "expected" | "handedDue" | "late" | "missing" | "toMark" | "marked30") => classes.reduce((t, c) => t + c[k], 0);
  const quiet = classes.reduce((t, c) => t + c.quiet.length, 0);
  const done = pct(sum("handedDue"), sum("expected"));

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Report</p>
          <h1 className="h1 mt-2">All classes</h1>
          <p className="mt-2 max-w-2xl text-mute">Every class at a glance: hand-ins against deadlines, marking still to do, average marks and students who have been quiet for a week. Open a class to see each student.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/classes" className="btn-ghost">🏫 Manage classes</Link>
          <Link href="/admin/teachers" className="btn-ghost">🧑‍🏫 Teachers</Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4" data-report-totals>
        {[
          ["Classes", String(classes.length), "bg-sky-100"],
          ["Students", String(sum("students")), "bg-lime-100"],
          ["Handed in on time or late", done == null ? "No deadlines yet" : `${done}%`, "bg-lilac-100"],
          ["Waiting for marking", String(sum("toMark")), sum("toMark") ? "bg-tang-100" : "bg-white"],
        ].map(([label, n, bg]) => (
          <div key={label} className={`rounded-3xl border border-line p-5 ${bg}`}>
            <p className="text-sm font-bold text-mute">{label}</p>
            <p className="mt-1 font-display text-3xl font-bold">{n}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-mute">
        Last 30 days: {sum("tasks30")} tasks set, {sum("marked30")} hand-ins marked. Missing hand-ins (deadline passed): {sum("missing")}, of which late but handed in: {sum("late")}. Quiet this week: {quiet} student{quiet === 1 ? "" : "s"}.
      </p>

      <div className="space-y-4">
        {classes.map((c) => {
          const rate = pct(c.handedDue, c.expected);
          return (
            <section key={c.id} className="card space-y-3" data-report-class>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <LevelChip level={c.level} />
                    <h2 className="font-display text-xl font-bold">{c.name}</h2>
                  </div>
                  <p className="mt-1 text-sm text-mute">
                    {c.teachers.map((t, i) => (
                      <span key={t.id}>{i ? " · " : ""}{t.name || "Teacher"}{t.role !== "main" ? ` (${ROLE_LABEL[t.role].toLowerCase()})` : ""}</span>
                    ))}
                    {c.lastActivity ? ` · last activity ${relTime(c.lastActivity)}` : " · no activity yet"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/teacher/classes/${c.id}/dashboard`} className="btn-soft">📊 Dashboard</Link>
                  <Link href={`/teacher/classes/${c.id}`} className="btn-soft">Open class</Link>
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4 lg:grid-cols-7">
                {[
                  ["Students", c.students],
                  ["Tasks", `${c.tasks} (${c.tasks30} in 30 days)`],
                  ["Handed in", rate == null ? "No deadline passed" : `${rate}% (${c.handedDue}/${c.expected})`],
                  ["Late", c.late],
                  ["Missing", c.missing],
                  ["To mark", c.toMark],
                  ["Average mark", c.avgPct == null ? "—" : `${c.avgPct}%`],
                ].map(([k, v]) => (
                  <div key={k as string} className="rounded-2xl bg-paper p-2.5">
                    <dt className="text-xs font-bold text-mute">{k}</dt>
                    <dd className={`font-bold ${(k === "Missing" || k === "To mark") && Number(v) > 0 ? "text-rose-500" : ""}`}>{v}</dd>
                  </div>
                ))}
              </dl>
              {c.quiet.length > 0 && (
                <p className="rounded-2xl bg-butter-100 px-3 py-2 text-sm">
                  <b>Quiet this week ({c.quiet.length}):</b> {c.quiet.slice(0, 8).join(", ")}{c.quiet.length > 8 ? ` and ${c.quiet.length - 8} more` : ""}
                </p>
              )}
            </section>
          );
        })}
        {!classes.length && <p className="card text-center text-mute">No classes yet. <Link href="/admin/classes#new-class" className="font-bold underline">Open the first one</Link>.</p>}
      </div>
    </>
  );
}
