/**
 * Data for the class dashboard (teachers and the admin): every task × every student, IELTS
 * bands and study activity. Read as the signed-in teacher, so Row Level Security decides what
 * they see (the admin sees every class).
 */
import { allRows, loadPulse, loadStudyLog, type LogRow, type PulseRow } from "@/lib/progress/study";
import { statusFromRows, type Row as ResultRow } from "@/lib/course/certificate";
import { planOf } from "@/lib/course/framework";
import { unitSlug } from "@/lib/course/online";
import { attendancePct, type Presence } from "@/lib/report/types";
import type { createClient } from "@/lib/supabase/server";

type Supa = Awaited<ReturnType<typeof createClient>>;

export type BoardTask = { id: string; title: string; skill: string; kind: "lesson" | "writing" | "speaking" | "other"; max: number; due_at: string | null; created_at: string; handed: number; marked: number; avgPct: number | null };
export type Cell = { state: "marked" | "to-mark" | "late" | "missing" | "open"; score: number | null; pct: number | null; at: string | null };
export type BoardStudent = { id: string; name: string; username: string | null; cells: Record<string, Cell>; done: number; missing: number; avgPct: number | null; listening: number | null; reading: number | null; writing: number | null; speaking: number | null; ieltsCount: number; register: { session: string; status: Presence }[]; units: number | null };

export type ClassBoard = {
  cls: { id: string; name: string; level: string; description: string; teacher: string };
  tasks: BoardTask[];
  students: BoardStudent[];
  pulse: PulseRow[];
  totals: { avgPct: number | null; completion: number | null; toMark: number; activeWeek: number; writing: number | null; speaking: number | null };
  /** For the live charts: every study day of the class (90 days) and the marked IELTS answers, newest first. */
  log: LogRow[];
  ielts: { id: string; user_id: string; skill: "listening" | "reading" | "writing" | "speaking"; task: number | null; overall: number; crits: number[]; types: Record<string, { right: number; total: number }> | null; at: string }[];
  /** Lessons with a register, oldest first. */
  sessions: { id: string; at: string; topic: string }[];
  /** The class's own course: how many students finished each unit, and their average score there. */
  course: { code: string; units: { label: string; title: string; done: number; avg: number | null }[] } | null;
  recent: { kind: string; label: string; student: string; href: string; at: string; score: string }[];
};

const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const half = (x: number | null) => (x == null ? null : Math.round(x * 2) / 2);

export async function loadClassBoard(supabase: Supa, classId: string): Promise<ClassBoard | null> {
  // All at once; Row Level Security keeps another teacher's class (and its rows) out.
  const [{ data: cls }, { data: members }, { data: assignments }, subs, att, { data: courseRow }] = await Promise.all([
    supabase.from("classes").select("id, name, level, description, teacher_id, profiles!classes_teacher_id_fkey(full_name)").eq("id", classId).maybeSingle(),
    supabase.from("class_members").select("student_id, profiles(id, full_name, username)").eq("class_id", classId),
    supabase.from("assignments").select("id, title, skill, max_score, due_at, created_at, ielts_kind").eq("class_id", classId).order("created_at", { ascending: false }),
    allRows((a, b) => supabase.from("submissions").select("id, student_id, assignment_id, score, graded_at, submitted_at, assignments!inner(class_id)").eq("assignments.class_id", classId).order("id").range(a, b)),
    allRows<{ session_id: string; student_id: string; status: Presence; class_sessions: { starts_at: string; topic: string | null } | null }>((a, b) => supabase.from("attendance").select("session_id, student_id, status, class_sessions!inner(class_id, starts_at, topic)").eq("class_sessions.class_id", classId).order("session_id").order("student_id").range(a, b)),
    supabase.from("classes").select("course").eq("id", classId).maybeSingle(),
  ]);
  const code = (courseRow as { course?: string | null } | null)?.course?.toUpperCase() ?? null;
  const plan = code ? planOf(code) : undefined;
  const unitSlugs = code && plan ? [...plan.units.map((u) => unitSlug(`${code}-${String(u.no).padStart(2, "0")}`)), unitSlug(`${code}-T`)] : [];
  if (!cls) return null;
  const people = (members ?? [])
    .map((m) => m.profiles as unknown as { id: string; full_name: string; username: string | null } | null)
    .filter((p): p is { id: string; full_name: string; username: string | null } => !!p)
    .sort((a, b) => a.full_name.localeCompare(b.full_name, "vi"));
  const ids = people.map((p) => p.id);
  const logP = loadStudyLog(supabase, ids);
  const [{ data: wr }, { data: sp }, { data: tr }, results, pulse, log] = await Promise.all([
    ids.length ? supabase.from("writing_attempts").select("id, user_id, task, prompt_id, overall, ta, cc, lr, gra, created_at").in("user_id", ids).order("created_at", { ascending: false }).limit(400) : Promise.resolve({ data: [] }),
    ids.length ? supabase.from("speaking_attempts").select("id, user_id, set_id, overall, fc, lr, gra, pr, created_at").in("user_id", ids).order("created_at", { ascending: false }).limit(400) : Promise.resolve({ data: [] }),
    ids.length ? supabase.from("test_attempts").select("id, user_id, skill, test_id, band, by_type, created_at").in("user_id", ids).order("created_at", { ascending: false }).limit(400) : Promise.resolve({ data: [] }),
    ids.length && unitSlugs.length ? allRows<ResultRow & { student_id: string }>((a, b) => supabase.from("lesson_results").select("student_id, slug, score, total, done_parts, all_parts, updated_at").in("student_id", ids).in("slug", unitSlugs).order("student_id").order("slug").range(a, b)) : Promise.resolve([]),
    loadPulse(supabase, people.map((p) => ({ id: p.id, full_name: p.full_name })), logP).catch(() => [] as PulseRow[]),
    logP,
  ]);
  const writing = (wr ?? []) as { id: string; user_id: string; task: number; prompt_id: string; overall: number; ta: number; cc: number; lr: number; gra: number; created_at: string }[];
  const speaking = (sp ?? []) as { id: string; user_id: string; set_id: string; overall: number; fc: number; lr: number; gra: number; pr: number; created_at: string }[];
  const tests = (tr ?? []) as { id: string; user_id: string; skill: string; test_id: string; band: number; by_type: Record<string, { right: number; total: number }> | null; created_at: string }[];
  const allSubs = subs as unknown as { id: string; student_id: string; assignment_id: string; score: number | null; graded_at: string | null; submitted_at: string }[];
  const now = Date.now();

  const tasks: BoardTask[] = ((assignments ?? []) as { id: string; title: string; skill: string; max_score: number; due_at: string | null; created_at: string; ielts_kind: string | null }[]).map((a) => {
    const mine = allSubs.filter((s) => s.assignment_id === a.id);
    const pcts = mine.filter((s) => s.score != null).map((s) => (Number(s.score) / Number(a.max_score)) * 100);
    return {
      id: a.id,
      title: a.title,
      skill: a.skill,
      kind: (a.ielts_kind as BoardTask["kind"]) ?? "other",
      max: Number(a.max_score),
      due_at: a.due_at,
      created_at: a.created_at,
      handed: mine.length,
      marked: mine.filter((s) => s.graded_at).length,
      avgPct: pcts.length ? Math.round(avg(pcts)!) : null,
    };
  });

  const students: BoardStudent[] = people.map((p) => {
    const cells: Record<string, Cell> = {};
    const pcts: number[] = [];
    let done = 0;
    let missing = 0;
    for (const t of tasks) {
      const s = allSubs.find((x) => x.assignment_id === t.id && x.student_id === p.id);
      const overdue = !!t.due_at && new Date(t.due_at).getTime() < now;
      if (!s) {
        cells[t.id] = { state: overdue ? "missing" : "open", score: null, pct: null, at: null };
        if (overdue) missing++;
        continue;
      }
      done++;
      const pct = s.score == null ? null : Math.round((Number(s.score) / t.max) * 100);
      if (pct != null) pcts.push(pct);
      const late = !!t.due_at && new Date(s.submitted_at) > new Date(t.due_at);
      cells[t.id] = { state: s.graded_at ? "marked" : late ? "late" : "to-mark", score: s.score == null ? null : Number(s.score), pct, at: s.submitted_at };
    }
    const w = writing.filter((x) => x.user_id === p.id).slice(0, 5).map((x) => Number(x.overall));
    const sk = speaking.filter((x) => x.user_id === p.id).slice(0, 5).map((x) => Number(x.overall));
    const test = (skill: string) => half(avg(tests.filter((x) => x.user_id === p.id && x.skill === skill).slice(0, 5).map((x) => Number(x.band))));
    return {
      id: p.id,
      name: p.full_name || p.username || "Student",
      username: p.username,
      cells,
      done,
      missing,
      avgPct: pcts.length ? Math.round(avg(pcts)!) : null,
      listening: test("listening"),
      reading: test("reading"),
      writing: half(avg(w)),
      speaking: half(avg(sk)),
      ieltsCount: [...writing, ...speaking, ...tests].filter((x) => x.user_id === p.id).length,
      register: att.filter((x) => x.student_id === p.id).map((x) => ({ session: x.session_id, status: x.status })),
      units: code && plan ? statusFromRows(results.filter((x) => x.student_id === p.id), code).doneUnits : null,
    };
  });

  const dueTasks = tasks.filter((t) => t.due_at && new Date(t.due_at).getTime() < now);
  const handedDue = allSubs.filter((s) => dueTasks.some((t) => t.id === s.assignment_id)).length;
  const allPcts = students.flatMap((s) => Object.values(s.cells).filter((c) => c.pct != null).map((c) => c.pct!));
  const nameOf = new Map(students.map((s) => [s.id, s.name]));
  const titleOf = new Map(tasks.map((t) => [t.id, t]));
  const recent = [
    ...allSubs.map((s) => ({ kind: "task", label: titleOf.get(s.assignment_id)?.title ?? "Task", student: nameOf.get(s.student_id) ?? "Student", href: `/teacher/assignments/${s.assignment_id}`, at: s.submitted_at, score: s.score == null ? (s.graded_at ? "marked" : "to mark") : `${s.score}/${titleOf.get(s.assignment_id)?.max ?? ""}` })),
    ...writing.map((w) => ({ kind: "writing", label: `IELTS Writing Task ${w.task}`, student: nameOf.get(w.user_id) ?? "Student", href: `/writing/attempts/${w.id}`, at: w.created_at, score: `Band ${Number(w.overall).toFixed(1)}` })),
    ...speaking.map((w) => ({ kind: "speaking", label: "IELTS Speaking", student: nameOf.get(w.user_id) ?? "Student", href: `/speaking/attempts/${w.id}`, at: w.created_at, score: `Band ${Number(w.overall).toFixed(1)}` })),
    ...tests.map((w) => ({ kind: w.skill, label: `IELTS ${w.skill === "listening" ? "Listening" : "Reading"} test`, student: nameOf.get(w.user_id) ?? "Student", href: `/teacher/students/${w.user_id}#report=att.${w.skill}.${w.id}`, at: w.created_at, score: `Band ${Number(w.band).toFixed(1)}` })),
  ]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 15);

  return {
    cls: { id: cls.id, name: cls.name, level: cls.level, description: cls.description ?? "", teacher: (cls.profiles as unknown as { full_name: string } | null)?.full_name ?? "" },
    tasks,
    students,
    pulse,
    totals: {
      avgPct: allPcts.length ? Math.round(avg(allPcts)!) : null,
      completion: dueTasks.length && students.length ? Math.round((handedDue / (dueTasks.length * students.length)) * 100) : null,
      toMark: allSubs.filter((s) => !s.graded_at).length,
      activeWeek: pulse.filter((r) => r.stats.weekDays.some(Boolean)).length,
      writing: half(avg(students.map((s) => s.writing).filter((x): x is number => x != null))),
      speaking: half(avg(students.map((s) => s.speaking).filter((x): x is number => x != null))),
    },
    log,
    ielts: [
      ...writing.map((w) => ({ id: w.id, user_id: w.user_id, skill: "writing" as const, task: w.task, overall: Number(w.overall), crits: [w.ta, w.cc, w.lr, w.gra].map(Number), types: null, at: w.created_at })),
      ...speaking.map((w) => ({ id: w.id, user_id: w.user_id, skill: "speaking" as const, task: null, overall: Number(w.overall), crits: [w.fc, w.lr, w.gra, w.pr].map(Number), types: null, at: w.created_at })),
      ...tests.map((w) => ({ id: w.id, user_id: w.user_id, skill: (w.skill === "listening" ? "listening" : "reading") as "listening" | "reading", task: null, overall: Number(w.band), crits: [], types: w.by_type, at: w.created_at })),
    ],
    sessions: [...new Map(att.filter((x) => x.class_sessions).map((x) => [x.session_id, { id: x.session_id, at: x.class_sessions!.starts_at, topic: x.class_sessions!.topic ?? "" }])).values()].sort((a, b) => a.at.localeCompare(b.at)),
    course: code && plan ? {
      code,
      units: plan.units.map((u) => {
        const rows = results.filter((x) => x.slug === unitSlug(`${code}-${String(u.no).padStart(2, "0")}`) && x.total > 0);
        const m = avg(rows.map((x) => (x.score / x.total) * 100));
        return { label: String(u.no), title: u.title, done: rows.filter((x) => x.all_parts > 0 && x.done_parts >= x.all_parts).length, avg: m == null ? null : Math.round(m) };
      }),
    } : null,
    recent,
  };
}

/** The gradebook as CSV (Excel opens it), one row per student. */
export function boardCsv(b: ClassBoard) {
  const q = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const head = ["Student", "Username", ...b.tasks.map((t) => `${t.title} (/${t.max})`), "Handed in", "Missing", "Average %", "Attendance %", "Course units done", "Listening band", "Reading band", "Writing band", "Speaking band"];
  const rows = b.students.map((s) => [
    s.name,
    s.username ?? "",
    ...b.tasks.map((t) => {
      const c = s.cells[t.id];
      return c.score != null ? c.score : c.state === "missing" ? "missing" : c.state === "open" ? "" : "handed in";
    }),
    s.done,
    s.missing,
    s.avgPct ?? "",
    attendancePct(s.register) ?? "",
    s.units ?? "",
    s.listening ?? "",
    s.reading ?? "",
    s.writing ?? "",
    s.speaking ?? "",
  ]);
  return "﻿" + [head, ...rows].map((r) => r.map(q).join(",")).join("\r\n");
}
