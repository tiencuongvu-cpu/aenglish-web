import Link from "next/link";
import { PulseTable } from "@/components/progress/StudyCards";
import { requireRole } from "@/lib/auth";
import { loadPulse, quietFor } from "@/lib/progress/study";

export const metadata = { title: "Student progress" };

type Member = { student_id: string; classes: { id: string; name: string } | null };

/** Every approved student's study week, saved automatically (migration 008). */
export default async function AdminProgress({ searchParams }: { searchParams: Promise<{ class?: string }> }) {
  const { class: classId } = await searchParams;
  const { supabase } = await requireRole("admin");
  const [{ data: people }, { data: members }, { data: classes }] = await Promise.all([
    supabase.from("profiles").select("id, full_name").eq("role", "student").eq("status", "active").order("full_name"),
    supabase.from("class_members").select("student_id, classes(id, name)"),
    supabase.from("classes").select("id, name").order("name"),
  ]);
  const classOf = new Map<string, { ids: string[]; names: string[] }>();
  for (const m of (members ?? []) as unknown as Member[]) {
    if (!m.classes) continue;
    const c = classOf.get(m.student_id) ?? { ids: [], names: [] };
    c.ids.push(m.classes.id);
    c.names.push(m.classes.name);
    classOf.set(m.student_id, c);
  }
  const students = ((people ?? []) as { id: string; full_name: string }[])
    .filter((p) => !classId || (classId === "none" ? !classOf.has(p.id) : classOf.get(p.id)?.ids.includes(classId)))
    .map((p) => ({ ...p, extra: classOf.get(p.id)?.names.join(", ") || "Free learner" }));
  const rows = await loadPulse(supabase, students);

  const activeWeek = rows.filter((r) => r.stats.weekDays.some(Boolean)).length;
  const quiet = rows.filter((r) => quietFor(r)).length;
  const goal = rows.filter((r) => r.stats.goalDone >= r.stats.goalTotal).length;
  const lessonsWeek = rows.reduce((t, r) => t + r.stats.week.lesson, 0);
  const tiles: [string, string | number, string][] = [
    ["Studied this week", `${activeWeek}/${rows.length}`, "bg-lime-100"],
    ["Weekly goal reached", goal, "bg-sky-100"],
    ["Lessons checked this week", lessonsWeek, "bg-lilac-100"],
    ["Quiet for 7+ days", quiet, quiet ? "bg-rose-100" : "bg-white"],
  ];
  const filters: [string, string][] = [["", "Everyone"], ...((classes ?? []) as { id: string; name: string }[]).map((c) => [c.id, c.name] as [string, string]), ["none", "Free learners"]];

  return (
    <>
      <div>
        <p className="eyebrow">Admin</p>
        <h1 className="h1 mt-2">Student progress</h1>
        <p className="mt-2 max-w-2xl text-mute">Streaks, weekly goals, lesson scores and level checks for every approved student. Click a name to see their lessons and write them a note.</p>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map(([l, v, bg]) => (
          <div key={l} className={`rounded-3xl border border-line p-5 ${bg}`}>
            <p className="text-sm font-bold text-mute">{l}</p>
            <p className="mt-1 font-display text-4xl font-bold">{v}</p>
          </div>
        ))}
      </div>
      <section className="card space-y-4">
        <nav className="flex flex-wrap gap-2" aria-label="Filter by class">
          {filters.map(([id, name]) => (
            <Link key={id || "all"} href={id ? `/admin/progress?class=${id}` : "/admin/progress"} className={`chip ${String(classId ?? "") === id ? "bg-ink text-paper" : "bg-paper-2 hover:bg-line"}`}>
              {name}
            </Link>
          ))}
        </nav>
        <PulseTable rows={rows} extraLabel="Class" />
      </section>
    </>
  );
}
