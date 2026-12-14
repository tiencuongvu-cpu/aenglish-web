/**
 * The admin's view across the whole school (Vu, 14 Dec 2026): one row per class and one per teacher.
 * Server only; the caller must already have checked that the user is the admin (requireRole("admin")).
 * Read with the admin's own client: Row Level Security lets the admin read every class.
 */
import type { createClient } from "@/lib/supabase/server";

type Supa = Awaited<ReturnType<typeof createClient>>;

const DAY = 86_400_000;

export type ClassReport = {
  id: string;
  name: string;
  level: string;
  teacherId: string;
  teachers: { id: string; name: string; role: "main" | "full" | "marking" }[];
  students: number;
  tasks: number;
  tasks30: number;
  /** Hand-ins expected for tasks whose deadline has passed (tasks × students). */
  expected: number;
  handedDue: number;
  late: number;
  missing: number;
  toMark: number;
  marked30: number;
  avgPct: number | null;
  /** Students with no study and no hand-in in the last 7 days. */
  quiet: string[];
  lastActivity: string | null;
};

export type TeacherReport = {
  id: string;
  name: string;
  role: string;
  status: string;
  canCreate: boolean;
  isTest: boolean;
  joined: string;
  main: { id: string; name: string }[];
  co: { id: string; name: string; role: "full" | "marking" }[];
  students: number;
  tasks30: number;
  toMark: number;
  marked30: number;
};

type Row = Record<string, unknown>;

export async function schoolReport(supabase: Supa): Promise<{ classes: ClassReport[]; teachers: TeacherReport[] }> {
  const since7 = new Date(Date.now() - 7 * DAY);
  const since30 = new Date(Date.now() - 30 * DAY).toISOString();
  const [{ data: cls }, { data: co }, { data: members }, { data: tasks }, { data: subs }, { data: staff }, { data: log }] = await Promise.all([
    supabase.from("classes").select("id, name, level, teacher_id, created_at").order("created_at", { ascending: false }),
    supabase.from("class_teachers").select("class_id, teacher_id, role"),
    supabase.from("class_members").select("class_id, student_id, profiles(full_name, is_test)"),
    supabase.from("assignments").select("id, class_id, due_at, max_score, created_at"),
    supabase.from("submissions").select("assignment_id, student_id, submitted_at, graded_at, score"),
    supabase.from("profiles").select("id, full_name, role, status, can_create_classes, is_test, created_at").in("role", ["teacher", "admin"]).order("full_name"),
    supabase.from("study_log").select("student_id, at").gte("at", since7.toISOString()),
  ]);

  const nameOf = new Map(((staff ?? []) as Row[]).map((p) => [p.id as string, String(p.full_name ?? "")]));
  const taskById = new Map(((tasks ?? []) as Row[]).map((t) => [t.id as string, t]));
  const active7 = new Set<string>();
  for (const l of (log ?? []) as Row[]) active7.add(l.student_id as string);
  for (const s of (subs ?? []) as Row[]) if (new Date(String(s.submitted_at)) >= since7) active7.add(s.student_id as string);

  const classes: ClassReport[] = ((cls ?? []) as Row[]).map((c) => {
    const id = c.id as string;
    const roster = ((members ?? []) as Row[])
      .filter((m) => m.class_id === id)
      .map((m) => ({ id: m.student_id as string, ...(m.profiles as { full_name: string; is_test?: boolean } | null) }))
      .filter((m) => !m.is_test);
    const ids = new Set(roster.map((m) => m.id));
    const myTasks = ((tasks ?? []) as Row[]).filter((t) => t.class_id === id);
    const taskIds = new Set(myTasks.map((t) => t.id as string));
    const mySubs = ((subs ?? []) as Row[]).filter((s) => taskIds.has(s.assignment_id as string) && ids.has(s.student_id as string));
    const now = Date.now();
    const due = myTasks.filter((t) => t.due_at && new Date(String(t.due_at)).getTime() < now);
    let handedDue = 0;
    let late = 0;
    for (const t of due) {
      for (const s of mySubs.filter((x) => x.assignment_id === t.id)) {
        handedDue++;
        if (new Date(String(s.submitted_at)).getTime() > new Date(String(t.due_at)).getTime()) late++;
      }
    }
    // Late hand-ins of tasks still open don't exist yet; hand-ins after a passed deadline count above.
    const expected = due.length * roster.length;
    const graded = mySubs.filter((s) => s.score != null);
    const pcts = graded.map((s) => (Number(s.score) / Number(taskById.get(s.assignment_id as string)?.max_score ?? 10)) * 100);
    const times = [...mySubs.map((s) => String(s.submitted_at)), ...myTasks.map((t) => String(t.created_at))].sort();
    return {
      id,
      name: String(c.name),
      level: String(c.level),
      teacherId: c.teacher_id as string,
      teachers: [
        { id: c.teacher_id as string, name: nameOf.get(c.teacher_id as string) ?? "", role: "main" as const },
        ...((co ?? []) as Row[])
          .filter((t) => t.class_id === id)
          .map((t) => ({ id: t.teacher_id as string, name: nameOf.get(t.teacher_id as string) ?? "", role: t.role as "full" | "marking" })),
      ],
      students: roster.length,
      tasks: myTasks.length,
      tasks30: myTasks.filter((t) => String(t.created_at) >= since30).length,
      expected,
      handedDue,
      late,
      missing: Math.max(0, expected - handedDue),
      toMark: mySubs.filter((s) => !s.graded_at).length,
      marked30: mySubs.filter((s) => s.graded_at && String(s.graded_at) >= since30).length,
      avgPct: pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : null,
      quiet: roster.filter((m) => !active7.has(m.id)).map((m) => String(m.full_name ?? "").trim() || "Student"),
      lastActivity: times.at(-1) ?? null,
    };
  });

  const teachers: TeacherReport[] = ((staff ?? []) as Row[]).map((p) => {
    const id = p.id as string;
    const main = classes.filter((c) => c.teacherId === id);
    const coOf = classes.flatMap((c) => c.teachers.filter((t) => t.id === id && t.role !== "main").map((t) => ({ c, role: t.role as "full" | "marking" })));
    const all = [...main, ...coOf.map((x) => x.c)];
    const studentIds = new Set(
      ((members ?? []) as Row[]).filter((m) => all.some((c) => c.id === m.class_id)).map((m) => m.student_id as string),
    );
    return {
      id,
      name: String(p.full_name ?? ""),
      role: String(p.role),
      status: String(p.status),
      canCreate: p.role === "admin" || p.can_create_classes !== false,
      isTest: !!p.is_test,
      joined: String(p.created_at),
      main: main.map((c) => ({ id: c.id, name: c.name })),
      co: coOf.map((x) => ({ id: x.c.id, name: x.c.name, role: x.role })),
      students: studentIds.size,
      tasks30: all.reduce((t, c) => t + c.tasks30, 0),
      toMark: all.reduce((t, c) => t + c.toMark, 0),
      marked30: all.reduce((t, c) => t + c.marked30, 0),
    };
  });

  return { classes, teachers };
}
