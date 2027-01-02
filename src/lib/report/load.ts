/**
 * Reads and prepares the live reports on the server. Always called with the signed-in person's client, so
 * Row Level Security decides which students and classes can appear.
 */
import { publishedPosts } from "@/lib/content/cache";
import type { ClassBoard } from "@/lib/class-board";
import { TYPE_LABEL } from "@/lib/ielts-tests/marking";
import { loadCustomIelts } from "@/lib/ielts-custom";
import { vnDay } from "@/lib/pig/engine";
import { allRows, exercisesOfBody, loadStudyLog, pct, statsFromLog, type LogRow, type PartResult } from "@/lib/progress/study";
import { courseTitle } from "@/lib/course/certificate";
import { setTitle } from "@/lib/speaking";
import { getPrompt } from "@/lib/writing";
import {
  addDays, asSkill, attendancePct, critAverages, IELTS_SKILLS, meanPct, mondayOf, SOON_DAYS, sumTypes, taskState,
  type Attempt, type ClassGlance, type ClassReport, type LessonRow, type LogItem, type StudentReport, type TaskRow,
} from "./types";

type Reader = { from: (t: string) => any }; // eslint-disable-line @typescript-eslint/no-explicit-any
type Row = Record<string, unknown>;
const day = (iso: unknown) => vnDay(new Date(String(iso)));
const KIND: Record<string, string> = { lesson: "Lesson", writing: "IELTS Writing", speaking: "IELTS Speaking", pig: "Pig Talk", level: "Level check", review: "Word review", game: "Word game", dsat: "Digital SAT practice" };

/** Everything one student's charts need. `staff` sends task links to the teacher's pages. */
export async function loadStudentReport(supabase: Reader, studentId: string, staff = false): Promise<StudentReport> {
  const newest = (t: string, cols: string, n: number) => supabase.from(t).select(cols).eq("user_id", studentId).order("created_at", { ascending: false }).limit(n);
  const work = (async () => {
    const { data: members } = await supabase.from("class_members").select("class_id, classes(id, name)").eq("student_id", studentId);
    const names = new Map<string, string>();
    for (const m of (members ?? []) as { classes: { id: string; name: string } | null }[]) if (m.classes) names.set(m.classes.id, m.classes.name);
    if (!names.size) return { names, tasks: [] as Row[], subs: [] as Row[] };
    const [tasks, subs] = await Promise.all([
      allRows<Row>((a, b) => supabase.from("assignments").select("id, class_id, title, skill, max_score, due_at, created_at").in("class_id", [...names.keys()]).order("id").range(a, b)),
      allRows<Row>((a, b) => supabase.from("submissions").select("assignment_id, score, feedback, graded_at, submitted_at").eq("student_id", studentId).order("id").range(a, b)),
    ]);
    return { names, tasks, subs };
  })();
  const [log, { data: w }, { data: s }, { data: t }, { data: lr }, posts, { names, tasks, subs }] = await Promise.all([
    loadStudyLog(supabase, [studentId]),
    newest("writing_attempts", "id, task, prompt_id, word_count, minutes, overall, ta, cc, lr, gra, engine, created_at", 40),
    newest("speaking_attempts", "id, mode, set_id, seconds, overall, fc, lr, gra, pr, engine, created_at", 40),
    newest("test_attempts", "id, skill, test_id, score, total, band, by_type, created_at", 80),
    supabase.from("lesson_results").select("slug, title, level, parts, score, total, done_parts, all_parts, updated_at").eq("student_id", studentId).order("updated_at", { ascending: false }).limit(40),
    publishedPosts(),
    work,
    loadCustomIelts(), // titles of questions cô An added
  ]);

  const attempts: Attempt[] = [
    ...((w ?? []) as Row[]).map((r): Attempt => ({
      id: String(r.id), skill: "writing", label: getPrompt(String(r.prompt_id))?.title ?? "IELTS Writing", band: Number(r.overall), at: day(r.created_at),
      crits: [r.ta, r.cc, r.lr, r.gra].map(Number), types: [], estimate: r.engine === "estimate", href: `/writing/attempts/${r.id}`,
      note: [`Task ${r.task}`, r.word_count ? `${r.word_count} words` : "", r.minutes ? `${r.minutes} min` : ""].filter(Boolean).join(" · "),
    })),
    ...((s ?? []) as Row[]).map((r): Attempt => ({
      id: String(r.id), skill: "speaking", label: setTitle(String(r.set_id)), band: Number(r.overall), at: day(r.created_at),
      crits: [r.fc, r.lr, r.gra, r.pr].map(Number), types: [], estimate: r.engine === "estimate", href: `/speaking/attempts/${r.id}`,
      note: [r.mode === "mock" ? "Full mock" : r.mode === "part1" ? "Part 1" : "Parts 2 and 3", r.seconds ? `${Math.max(1, Math.round(Number(r.seconds) / 60))} min of speaking` : ""].filter(Boolean).join(" · "),
    })),
    ...((t ?? []) as Row[]).map((r): Attempt => {
      const skill = r.skill === "listening" ? "listening" : "reading";
      return {
        id: String(r.id), skill, label: `${skill === "listening" ? "Listening" : "Reading"} test ${/\d+/.exec(String(r.test_id))?.[0].replace(/^0+/, "") ?? ""}`.trim(), band: Number(r.band), at: day(r.created_at), crits: [],
        types: Object.entries((r.by_type as Record<string, { right: number; total: number }> | null) ?? {}).map(([k, v]) => ({ label: TYPE_LABEL[k] ?? k, right: v.right, total: v.total })),
        estimate: false, note: `${r.score} of ${r.total} right`, href: staff ? null : `/tests/${skill}/${r.test_id}?review=${r.id}`,
      };
    }),
  ]
    .filter((a) => Number.isFinite(a.band) && a.band > 0)
    .reverse()
    .sort((a, b) => a.at.localeCompare(b.at));

  const soon = addDays(vnDay(), SOON_DAYS);
  const subOf = new Map(subs.map((x) => [x.assignment_id as string, x]));
  const taskRows: TaskRow[] = tasks
    .map((a): TaskRow => {
      const sub = subOf.get(a.id as string) as { score: number | null; feedback: string | null; graded_at: string | null; submitted_at: string } | undefined;
      const due = (a.due_at as string | null) ?? null;
      const score = sub?.score == null ? null : Number(sub.score);
      return {
        id: String(a.id), title: String(a.title), skill: asSkill(String(a.skill)), cls: names.get(String(a.class_id)) ?? "", due: due && day(due), at: sub ? day(sub.submitted_at) : null,
        state: taskState(sub, due), late: !!sub && !!due && new Date(sub.submitted_at) > new Date(due), score, max: Number(a.max_score),
        pct: score == null ? null : Math.round((score / Number(a.max_score)) * 100), feedback: (sub?.feedback ?? "").slice(0, 600), href: `/${staff ? "teacher" : "student"}/assignments/${a.id}`,
      };
    })
    .filter((t) => t.state !== "todo" || !t.due || t.due <= soon) // a whole course is set at once: only work that is near
    .sort((a, b) => String(a.at ?? a.due ?? "9").localeCompare(String(b.at ?? b.due ?? "9")));

  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const lessons: LessonRow[] = ((lr ?? []) as Row[])
    .map((r): LessonRow => {
      const slug = String(r.slug);
      const post = bySlug.get(slug);
      const sections = post ? exercisesOfBody(post.body).map((e) => e.section) : [];
      const parts = Object.entries((r.parts as Record<string, PartResult> | null) ?? {}).sort((a, b) => Number(a[0]) - Number(b[0]));
      const used = new Map<string, number>();
      return {
        slug, title: String(r.title || post?.title || slug), level: (r.level as string | null) ?? null, score: Number(r.score), total: Number(r.total),
        pct: parts.length ? pct(parts.reduce((n, [, p]) => n + p.b, 0), parts.reduce((n, [, p]) => n + p.t, 0)) : pct(Number(r.score), Number(r.total)), // of the exercises already tried
        done: Number(r.done_parts), all: Number(r.all_parts), at: day(r.updated_at),
        parts: parts.map(([k, p]) => {
          const base = sections[Number(k)] ?? `Exercise ${Number(k) + 1}`;
          const n = (used.get(base) ?? 0) + 1;
          used.set(base, n);
          return { label: n > 1 ? `${base} (${n})` : base, best: p.b, total: p.t, tries: p.n };
        }),
        href: bySlug.has(slug) ? `/library/${slug}` : staff ? `/teacher/students/${studentId}/work?tab=lessons` : "/student/work?tab=lessons",
      };
    })
    .reverse();

  const titles = new Map<string, { label: string; href?: string }>();
  for (const l of lessons) titles.set(`lesson:${l.slug}`, { label: l.title, href: l.href });
  for (const a of attempts) titles.set(`${a.skill}:${a.id}`, { label: `${a.label}, Band ${a.band.toFixed(1)}`, href: a.href ?? undefined });
  const byDay: Record<string, LogItem[]> = {};
  for (const r of log) {
    const known = titles.get(`${r.kind}:${r.ref ?? ""}`) ?? (r.kind === "lesson" && bySlug.get(r.ref ?? "") ? { label: bySlug.get(r.ref ?? "")!.title, href: `/library/${r.ref}` } : null);
    (byDay[r.day] ??= []).push({ kind: r.kind, label: known?.label ?? KIND[r.kind] ?? "Practice", ...(known?.href ? { href: known.href } : {}) });
  }
  const { streak, best, activeDays30, lastDay } = statsFromLog(log, [studentId]).get(studentId)!;
  return { today: vnDay(), attempts, tasks: taskRows, lessons, log: byDay, stats: { streak, best, activeDays30, lastDay } };
}

/** The class dashboard's numbers in the shape the live charts read. No extra database reads. */
export function classReport(b: ClassBoard): ClassReport {
  const stats = new Map(b.pulse.map((p) => [p.id, p.stats]));
  const levels = new Map(b.pulse.map((p) => [p.id, p.level?.level ?? null]));
  const log: ClassReport["log"] = {};
  for (const r of b.log) {
    const list = (log[r.day] ??= []);
    const mine = list.find((x) => x.id === r.student_id);
    if (!mine) list.push({ id: r.student_id, kinds: [KIND[r.kind] ?? "Practice"] });
    else if (!mine.kinds.includes(KIND[r.kind] ?? "Practice")) mine.kinds.push(KIND[r.kind] ?? "Practice");
  }
  const soon = addDays(vnDay(), SOON_DAYS);
  return {
    id: b.cls.id,
    today: vnDay(),
    log,
    sessions: b.sessions.map((s) => ({ ...s, at: day(s.at) })),
    course: b.course && { title: courseTitle(b.course.code).replace(/^Aenglish /, ""), units: b.course.units },
    tasks: b.tasks.filter((t) => t.handed > 0 || !t.due_at || day(t.due_at) <= soon).map((t) => ({ id: t.id, title: t.title, skill: asSkill(t.skill), due: t.due_at && day(t.due_at), at: day(t.created_at) })),
    students: b.students.map((s) => {
      const mine = b.ielts.filter((x) => x.user_id === s.id).sort((x, y) => x.at.localeCompare(y.at));
      const of = (skill: string) => critAverages(mine.filter((x) => x.skill === skill).map((x) => x.crits));
      const types = (skill: string) => sumTypes(mine.filter((x) => x.skill === skill).slice(-5).map((x) => ({ types: Object.entries(x.types ?? {}).map(([k, v]) => ({ label: TYPE_LABEL[k] ?? k, right: v.right, total: v.total })) }))).map(({ label, right, total }) => ({ label, right, total }));
      const st = stats.get(s.id);
      return {
        id: s.id, name: s.name, avg: s.avgPct, done: s.done, missing: s.missing, listening: s.listening, reading: s.reading, writing: s.writing, speaking: s.speaking, streak: st?.streak ?? 0, lastDay: st?.lastDay ?? null,
        cells: Object.fromEntries(Object.entries(s.cells).map(([k, c]) => [k, { s: c.state === "open" ? "todo" : c.state === "late" || c.state === "to-mark" ? "waiting" : c.state, p: c.pct }])),
        crits: { writing: of("writing"), speaking: of("speaking") },
        types: { listening: types("listening"), reading: types("reading") },
        register: Object.fromEntries(s.register.map((x) => [x.session, x.status])), here: attendancePct(s.register), units: s.units, level: levels.get(s.id) ?? null,
        bands: (["listening", "reading", "writing", "speaking"] as const).flatMap((k) => mine.filter((x) => x.skill === k).slice(-10)).map((x) => ({ skill: x.skill, band: x.overall, at: day(x.at) })),
      };
    }),
  };
}

/** One line per class for the teacher's home page. */
export function classGlances(input: {
  classes: { id: string; name: string }[];
  members: { class_id: string; student_id: string; name: string }[];
  tasks: { id: string; class_id: string; title: string; skill: string; max_score: number; due_at: string | null; created_at: string }[];
  subs: { assignment_id: string; student_id: string; score: number | null; graded_at: string | null }[];
  log: LogRow[];
  register: { student_id: string; status: string; class_id: string }[];
}): ClassGlance[] {
  const today = vnDay();
  const monday = mondayOf(today);
  const now = Date.now();
  const subsOf = new Map<string, typeof input.subs>();
  for (const s of input.subs) (subsOf.get(s.assignment_id) ?? subsOf.set(s.assignment_id, []).get(s.assignment_id)!).push(s);
  const daysOf = new Map<string, string[]>();
  for (const r of input.log) (daysOf.get(r.student_id) ?? daysOf.set(r.student_id, []).get(r.student_id)!).push(r.day);
  return input.classes.map((c) => {
    const people = input.members.filter((m) => m.class_id === c.id);
    const ids = new Set(people.map((p) => p.student_id));
    const tasks = input.tasks
      .filter((t) => t.class_id === c.id)
      .map((t) => {
        const rows = (subsOf.get(t.id) ?? []).filter((s) => ids.has(s.student_id)); // not someone who has left the class
        return { ...t, rows, pcts: rows.filter((s) => s.score != null).map((s) => (Number(s.score) / Number(t.max_score)) * 100) };
      });
    const due = tasks.filter((t) => t.due_at && new Date(t.due_at).getTime() < now);
    const activeIn = (from: string) => people.filter((p) => daysOf.get(p.student_id)?.some((d) => d >= from && d < addDays(from, 7))).length;
    const skills: ClassGlance["skills"] = {};
    for (const k of IELTS_SKILLS) {
      const v = meanPct(tasks.filter((t) => asSkill(t.skill) === k).flatMap((t) => t.pcts));
      if (v != null) skills[k] = v;
    }
    return {
      id: c.id, name: c.name, students: people.length,
      handed: due.length && people.length ? Math.round((due.reduce((n, t) => n + t.rows.length, 0) / (due.length * people.length)) * 100) : null,
      avg: meanPct(tasks.flatMap((t) => t.pcts)),
      active: activeIn(monday),
      toMark: tasks.reduce((n, t) => n + t.rows.filter((s) => !s.graded_at).length, 0),
      here: attendancePct(input.register.filter((x) => x.class_id === c.id && ids.has(x.student_id))),
      quiet: people.map((p) => ({ id: p.student_id, name: p.name, last: daysOf.get(p.student_id)?.reduce((a, b) => (a > b ? a : b)) ?? null })).filter((p) => !p.last || p.last <= addDays(today, -7)),
      skills,
      weeks: Array.from({ length: 8 }, (_, i) => addDays(monday, (i - 7) * 7)).map((m) => ({ monday: m, active: activeIn(m) })),
      tasks: due.sort((a, b) => String(b.due_at).localeCompare(String(a.due_at))).slice(0, 8).map((t) => ({ id: t.id, title: t.title, handed: t.rows.length, avg: meanPct(t.pcts) })),
    };
  });
}

/** Who came to which class's lessons, for the attendance numbers. Empty until a register is taken. */
export async function loadRegister(supabase: Reader, classIds: string[]) {
  if (!classIds.length) return [];
  const rows = await allRows<{ student_id: string; status: string; class_sessions: { class_id: string } | null }>((a, b) => supabase.from("attendance").select("session_id, student_id, status, class_sessions!inner(class_id)").in("class_sessions.class_id", classIds).order("session_id").order("student_id").range(a, b));
  return rows.flatMap((r) => (r.class_sessions ? [{ student_id: r.student_id, status: r.status, class_id: r.class_sessions.class_id }] : []));
}
