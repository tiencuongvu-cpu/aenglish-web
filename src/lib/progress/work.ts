/**
 * "My work": everything a student has done, for the student (/student/work) and for their teacher
 * and the admin (/teacher/students/[id]/work). Pure helpers here; the page is StudentWork.
 */
import { sameAnswer } from "@/lib/lesson";
import type { Exercise, PartResult, SavedAnswer } from "./study";

export const WORK_TABS = [
  { id: "recent", label: "Recent" },
  { id: "lessons", label: "News Lessons" },
  { id: "writing", label: "Writing in lessons" },
  { id: "ielts-writing", label: "IELTS Writing" },
  { id: "ielts-speaking", label: "IELTS Speaking" },
  { id: "tasks", label: "Class tasks" },
  { id: "level", label: "Level checks" },
  { id: "pig", label: "Pig Talk" },
] as const;
export type WorkTab = (typeof WORK_TABS)[number]["id"];
export const isWorkTab = (s: unknown): s is WorkTab => WORK_TABS.some((t) => t.id === s);

/** The day answers started to be kept (Vu, 14 Dec 2026). Older results only have scores. */
export const KEPT_SINCE = "14 Dec 2026";

export type QuizLine = { kind: "quiz"; question: string; options: { text: string; correct: boolean }[]; pick: number | null; ok: boolean };
export type GapSeg = { t: string } | { typed: string; answers: string[]; ok: boolean };
export type GapLine = { kind: "gap"; segs: GapSeg[] };
export type ReviewLine = QuizLine | GapLine;

/** One exercise with the student's answers next to the right ones. null when no answers were kept. */
export function reviewAnswers(ex: Exercise, answers: SavedAnswer[] | undefined | null): ReviewLine[] | null {
  if (!answers) return null;
  if (ex.kind === "quiz") {
    if (answers.length !== ex.items.length) return null;
    return ex.items.map((q, i) => {
      const a = answers[i];
      const pick = typeof a === "number" && q.options[a] ? a : null;
      return { kind: "quiz", question: q.question, options: q.options, pick, ok: pick != null && q.options[pick].correct };
    });
  }
  let g = 0;
  const total = ex.items.reduce((n, it) => n + it.filter((p) => "answers" in p).length, 0);
  if (answers.length !== total) return null;
  return ex.items.map((line) => ({
    kind: "gap",
    segs: line.map((p) => {
      if (!("answers" in p)) return { t: p.t };
      const typed = String(answers[g++] ?? "");
      return { typed, answers: p.answers, ok: p.answers.some((x) => sameAnswer(typed, x)) };
    }),
  }));
}

export type ExerciseReview = { ex: number; section: string; kind: Exercise["kind"]; part: PartResult | null; last: ReviewLine[] | null; best: ReviewLine[] | null };

/** Every exercise of a lesson with the saved result and answers (exercises not tried yet have part null). */
export function reviewLesson(exercises: Exercise[], parts: Record<string, PartResult> | null | undefined): ExerciseReview[] {
  return exercises.map((ex, i) => {
    const part = parts?.[i] ?? null;
    const last = reviewAnswers(ex, part?.a);
    // Show the best try separately only when it is better than the last one.
    const best = part && part.b > part.s ? reviewAnswers(ex, part.ba) : null;
    return { ex: i, section: ex.section, kind: ex.kind, part, last, best };
  });
}

/** A readable name for a lesson writing part id. */
export function partLabel(part: string) {
  const m = part.match(/^ielts-task-([12])/);
  if (m) return `IELTS Writing Task ${m[1]}`;
  if (part === "ielts-writing") return "IELTS Writing practice";
  const words = part.replace(/-\d+$/, "").replace(/-/g, " ").trim();
  return words ? words[0].toUpperCase() + words.slice(1) : "Writing";
}

/** Level check answers as saved by /api/progress: [{q, o, a, pick}] (or, if ever plain, option numbers). */
export type LevelAnswer = { q: string; o: string[]; a: number; pick: number | null };
export function levelAnswers(raw: unknown, current: { q: string; o: string[]; a: number }[]): LevelAnswer[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((x, i) => {
      if (x && typeof x === "object" && "q" in x) {
        const r = x as Partial<LevelAnswer>;
        return { q: String(r.q ?? ""), o: Array.isArray(r.o) ? r.o.map(String) : [], a: Number(r.a), pick: typeof r.pick === "number" ? r.pick : null };
      }
      const q = current[i];
      return q ? { q: q.q, o: q.o, a: q.a, pick: typeof x === "number" ? x : null } : null;
    })
    .filter((x): x is LevelAnswer => x !== null);
}

/**
 * A short plain-text account of a student's lesson work, for the AI feedback draft on a lesson
 * task: each exercise's score, the answers they got wrong (with the right ones) and their writing.
 */
export function lessonWorkText(
  exercises: Exercise[],
  parts: Record<string, PartResult> | null | undefined,
  writings: { part: string; body: string }[],
  max = 2400,
): string {
  const lines: string[] = [];
  for (const e of reviewLesson(exercises, parts)) {
    if (!e.part) {
      lines.push(`${e.section}: not tried.`);
      continue;
    }
    const wrong: string[] = [];
    for (const l of e.last ?? []) {
      if (l.kind === "quiz" && !l.ok) {
        const right = l.options.find((o) => o.correct)?.text ?? "";
        const pick = l.pick != null ? l.options[l.pick]?.text : "no answer";
        wrong.push(`"${l.question}" chose "${pick}" (right: "${right}")`);
      } else if (l.kind === "gap") {
        for (const s of l.segs) if ("typed" in s && !s.ok) wrong.push(`wrote "${s.typed || "nothing"}" (right: "${s.answers[0]}")`);
      }
    }
    lines.push(`${e.section}: ${e.part.s}/${e.part.t}${wrong.length ? `. Mistakes: ${wrong.slice(0, 4).join("; ")}` : ""}.`);
  }
  for (const w of writings) if (w.body.trim()) lines.push(`${partLabel(w.part)} (student's writing): """${w.body.trim().slice(0, 900)}"""`);
  return lines.join("\n").slice(0, max);
}
