/**
 * Every result a student has saved that is not a class mark, an IELTS band or a Library lesson: course units,
 * the register, level checks, the teacher's assessments, My words, writing in lessons and Pig Talk.
 * Called with the signed-in person's client (Row Level Security decides), or with the service role on the
 * parents' page, where `family` leaves out assessments the teacher has not shared.
 */
import { formView, STAGE_LABEL, type EntryRow } from "@/lib/assessment-entries";
import { coursesStarted, courseTitle, statusFromRows, type Row as ResultRow } from "@/lib/course/certificate";
import { planOf } from "@/lib/course/framework";
import { vnDay } from "@/lib/pig/engine";
import { placementLine, placementsOf } from "@/lib/placement/store";
import { allRows, pct } from "@/lib/progress/study";
import { partLabel } from "@/lib/progress/work";
import { MASTERED_BOX, wordStats } from "@/lib/progress/words";
import type { CourseRow, Presence, Records } from "./types";

type Reader = { from: (t: string) => any }; // eslint-disable-line @typescript-eslint/no-explicit-any
const day = (iso: unknown) => vnDay(new Date(String(iso)));

/** Progress through each course a student has started or whose class they are in. */
export function courseRows(rows: ResultRow[], classCourses: string[] = []): CourseRow[] {
  const by = new Map(rows.map((r) => [r.slug, r]));
  const codes = [...new Set([...classCourses.filter((c) => planOf(c)), ...coursesStarted(rows)])];
  return codes.map((code) => {
    const st = statusFromRows(rows, code);
    const names = new Map((planOf(code)?.units ?? []).map((u) => [u.no, u.title]));
    const unit = (suffix: string, label: string, title: string) => {
      const r = by.get(`course-${code.toLowerCase()}-${suffix}`);
      return { slug: `${code}-${suffix}`.toLowerCase(), label, title, done: r?.done_parts ?? 0, all: r?.all_parts ?? 0, pct: r && r.total ? pct(r.score, r.total) : null, at: r ? day(r.updated_at) : null };
    };
    const main = st.units.map(({ code: c }) => {
      const no = Number(c.slice(3));
      return unit(c.slice(3).toLowerCase(), String(no), names.get(no) ?? `Unit ${no}`);
    });
    const more = ["r1", "r2", "t", ...Array.from({ length: 20 }, (_, i) => `m${i + 1}`)]
      .filter((s) => by.has(`course-${code.toLowerCase()}-${s}`))
      .map((s) => unit(s, s.toUpperCase(), s === "t" ? "End-of-course test" : s.startsWith("m") ? `Mock exam ${s.slice(1)}` : `Review ${s.slice(1)}`));
    const scored = main.filter((u) => u.pct != null);
    return {
      code, title: courseTitle(code).replace(/^Aenglish /, ""), units: [...main, ...more], done: st.doneUnits, total: st.units.length,
      avg: scored.length ? Math.round(scored.reduce((t, u) => t + u.pct!, 0) / scored.length) : null, test: st.test?.pct ?? null,
      extras: rows.filter((r) => r.slug.startsWith(`course-${code.toLowerCase()}-`) && /-(prep|extra)$/.test(r.slug)).length,
    };
  });
}

export async function loadRecords(db: Reader, studentId: string, family = false): Promise<Records> {
  const forms = db.from("assessment_entries").select("*").eq("student_id", studentId).order("updated_at", { ascending: false }).limit(30);
  const [results, { data: classes }, { data: att }, checks, entries, words, { data: writings }, pig] = await Promise.all([
    allRows<ResultRow>((a, b) => db.from("lesson_results").select("slug, score, total, done_parts, all_parts, updated_at").eq("student_id", studentId).order("slug").range(a, b)),
    db.from("class_members").select("classes(id, name, course)").eq("student_id", studentId),
    db.from("attendance").select("session_id, status, class_sessions(class_id, starts_at, topic)").eq("student_id", studentId).limit(500),
    placementsOf(db, studentId, 12),
    (family ? forms.eq("shared", true) : forms) as PromiseLike<{ data: unknown }>, // no rows before update 032 has run
    allRows<{ word: string; meaning: string; box: number; due: string; lapses: number }>((a, b) => db.from("word_bank").select("word, meaning, box, due, lapses").eq("student_id", studentId).order("word").range(a, b)),
    db.from("lesson_writings").select("id, title, slug, part, word_count, updated_at").eq("student_id", studentId).order("updated_at", { ascending: false }).limit(60),
    allRows<{ spoken: boolean; created_at: string }>((a, b) => db.from("pig_answers").select("spoken, created_at").eq("student_id", studentId).order("id").range(a, b), 3000),
  ]);
  const st = wordStats(words);
  const fresh = words.filter((w) => w.box === 0).length;
  const mine = ((classes ?? []) as { classes: { id: string; name: string; course?: string | null } | null }[]).flatMap((c) => c.classes ?? []);
  const nameOf = new Map(mine.map((c) => [c.id, c.name]));
  const talkDays = new Set(pig.map((p) => day(p.created_at)));
  return {
    courses: courseRows(results, mine.flatMap((c) => c.course ?? [])),
    register: ((att ?? []) as { session_id: string; status: Presence; class_sessions: { class_id: string; starts_at: string; topic: string | null } | null }[])
      .filter((a) => a.class_sessions)
      .map((a) => ({ id: a.session_id, at: day(a.class_sessions!.starts_at), cls: nameOf.get(a.class_sessions!.class_id) ?? "", topic: a.class_sessions!.topic ?? "", status: a.status }))
      .sort((a, b) => a.at.localeCompare(b.at)),
    checks: checks.map((c) => ({ id: c.id, at: day(c.taken_at), line: placementLine(c), level: c.level, score: c.score, total: c.total })).reverse(),
    forms: ((entries.data ?? []) as EntryRow[]).map((e) => {
      const f = formView(e.form_id);
      const names = new Map((f?.criteria ?? []).map((c) => [c.id, c.label]));
      return { id: e.id, at: day(e.updated_at), stage: STAGE_LABEL[e.stage] ?? "Assessment", title: f?.title ?? e.form_id, ratings: Object.entries(e.ratings ?? {}).filter(([, n]) => n >= 1 && n <= 4).map(([k, n]) => ({ label: names.get(k) ?? k, n })), overall: e.overall ?? "", next: e.next_step ?? "", comment: e.comment ?? "" };
    }),
    words: {
      total: st.total, mastered: st.mastered, due: st.due, fresh, learning: words.filter((w) => w.box > 0 && w.box < MASTERED_BOX).length,
      hard: words.filter((w) => w.lapses > 0).sort((a, b) => b.lapses - a.lapses).slice(0, 8).map((w) => ({ word: w.word, meaning: w.meaning, lapses: w.lapses })),
    },
    writings: ((writings ?? []) as { id: string; title: string; slug: string; part: string; word_count: number; updated_at: string }[]).map((w) => ({ id: w.id, title: w.title || w.slug, part: partLabel(w.part), words: w.word_count, at: day(w.updated_at) })),
    talks: { n: pig.length, spoken: pig.filter((p) => p.spoken).length, days: talkDays.size, last: [...talkDays].sort().at(-1) ?? null },
  };
}
