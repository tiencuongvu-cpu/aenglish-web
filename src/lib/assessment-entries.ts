/**
 * Assessment forms filled in on the site (Vu, 17 Dec 2026; migration 032).
 * The forms themselves (criteria, can-do lines, options) come from the course plan in
 * src/lib/course/assessment.ts; the table assessment_entries keeps only what the teacher chose.
 */
import { SCALE, formById, type Criterion, type SessionForm, type StageForm } from "@/lib/course/assessment";

export type Stage = "session" | "unit" | "mid" | "review" | "final";

export type FormView = {
  id: string;
  level: string;
  title: string;
  stage: Stage;
  stageLabel: string;
  target?: string;
  criteria: (Criterion & { section?: string })[];
  canDo: string[];
  overall: { label: string; options: string[] } | null;
  next: string[];
  comment: string;
  exit?: string;
  record: string[];
};

export type EntryRow = {
  id: string;
  class_id: string;
  student_id: string;
  form_id: string;
  stage: Stage;
  session_id: string | null;
  ratings: Record<string, number>;
  can_do: Record<string, string>;
  overall: string | null;
  next_step: string | null;
  comment: string | null;
  shared: boolean;
  teacher_id: string | null;
  updated_at: string;
};

export const STAGE_LABEL: Record<Stage, string> = {
  session: "Lesson form",
  unit: "End-of-unit form",
  mid: "Mid-course assessment",
  review: "Review assessment",
  final: "Final assessment",
};

export const CAN_DO = ["yes", "partly", "not yet"] as const;
export const ratingLabel = (n: number) => SCALE.find((s) => s.score === n)?.label ?? "";

const isStage = (f: SessionForm | StageForm): f is StageForm => "stage" in f;

/** One form, in the same shape whatever its kind. Null if the id is not a form of the course plan. */
export function formView(id: string): FormView | null {
  if (!/^[A-Z][0-9A-Z]-[0-9A-Za-z-]{1,30}$/.test(id)) return null;
  const f = formById(id);
  if (!f) return null;
  if (isStage(f)) {
    return {
      id: f.id,
      level: f.id.slice(0, 2),
      title: f.title,
      stage: f.stage,
      stageLabel: STAGE_LABEL[f.stage],
      target: f.target,
      criteria: f.sections.flatMap((s) => s.criteria.map((c) => ({ ...c, section: s.skill }))),
      canDo: f.canDo,
      overall: f.overall,
      next: f.next,
      comment: f.comment,
      record: [],
    };
  }
  return {
    id: f.id,
    level: f.id.slice(0, 2),
    title: f.title,
    stage: "session",
    stageLabel: STAGE_LABEL.session,
    criteria: f.criteria,
    canDo: [],
    overall: null,
    next: [],
    comment: f.comment,
    exit: f.exit,
    record: f.record,
  };
}

/** A one-line summary of a filled-in form: "3 Met, 1 Developing". */
export function ratingSummary(ratings: Record<string, number>, names?: Record<number, string>): string {
  const counts = new Map<number, number>();
  for (const v of Object.values(ratings)) if (v >= 1 && v <= 4) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [4, 3, 2, 1]
    .filter((n) => counts.get(n))
    .map((n) => `${counts.get(n)} ${names?.[n] ?? ratingLabel(n)}`)
    .join(", ");
}

/** True when the table does not exist yet (migration 032 not run). */
export const tableMissing = (e: { code?: string; message?: string } | null | undefined) =>
  !!e && (e.code === "42P01" || e.code === "PGRST205" || /assessment_entries/.test(e.message ?? ""));
