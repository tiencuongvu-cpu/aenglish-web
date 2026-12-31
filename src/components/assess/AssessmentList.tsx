import type { ReactNode } from "react";
import { formView, ratingLabel, ratingSummary, type EntryRow, type Stage } from "@/lib/assessment-entries";

const RATING_VI: Record<number, string> = { 1: "Chưa đạt", 2: "Đang tiến bộ", 3: "Đạt", 4: "Vượt mục tiêu" };
const STAGE_VI: Record<Stage, string> = { session: "Đánh giá buổi học", unit: "Đánh giá cuối bài lớn", mid: "Đánh giá giữa khóa", review: "Đánh giá ôn tập", final: "Đánh giá cuối khóa" };

/** Every English text of these forms that needs a translation on the parent page. */
export function assessmentTexts(rows: EntryRow[]): string[] {
  return rows.flatMap((r) => {
    const f = formView(r.form_id);
    const labels = (f?.criteria ?? []).filter((c) => c.id in r.ratings).map((c) => c.label);
    return [r.comment, r.overall, r.next_step, f?.title, ...labels].filter((x): x is string => !!x);
  });
}

/**
 * The teacher's filled-in assessment forms, for the student and the parent (Vu, 17 Dec 2026).
 * English first, Vietnamese below, as for every student and parent guide.
 */
export default function AssessmentList({ rows, compact = false, tr }: { rows: EntryRow[]; compact?: boolean; /** Parent page: shows the Vietnamese of a text under it. */ tr?: (text: string) => ReactNode }) {
  if (!rows.length) return null;
  return (
    <ul className="space-y-3">
      {rows.map((r) => {
        const f = formView(r.form_id);
        const labels = new Map((f?.criteria ?? []).map((c) => [c.id, c.label]));
        const when = new Date(r.updated_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });
        return (
          <li key={r.id} className="rounded-2xl border border-line bg-white p-3">
            <p className="text-xs font-bold text-mute">{f ? `${f.stageLabel}: ${f.title}` : r.form_id} · {when}</p>
            {tr && f && <div lang="vi" className="text-xs text-mute">{STAGE_VI[f.stage]}{tr(f.title)}</div>}
            {Object.keys(r.ratings).length > 0 && <p className="mt-1 text-sm font-semibold">{ratingSummary(r.ratings)}{tr && <span lang="vi" className="block font-normal text-mute">{ratingSummary(r.ratings, RATING_VI)}</span>}</p>}
            {!compact && Object.keys(r.ratings).length > 0 && (
              <ul className="mt-1 grid gap-x-4 text-sm text-ink-2 sm:grid-cols-2">
                {Object.entries(r.ratings).map(([id, n]) => (
                  <li key={id}>{labels.get(id) ?? id}: <strong>{ratingLabel(n)}</strong>{tr && <> · {RATING_VI[n]}{tr(labels.get(id) ?? "")}</>}</li>
                ))}
              </ul>
            )}
            {r.overall && <p className="mt-1 text-sm"><strong>Overall{tr ? " · Đánh giá chung" : ""}:</strong> {r.overall}</p>}
            {tr && r.overall && tr(r.overall)}
            {r.next_step && <p className="text-sm"><strong>Next step{tr ? " · Bước tiếp theo" : ""}:</strong> {r.next_step}</p>}
            {tr && r.next_step && tr(r.next_step)}
            {r.comment && <p className="mt-1 text-sm leading-6 whitespace-pre-wrap">“{r.comment}”</p>}
            {tr && r.comment && tr(r.comment)}
          </li>
        );
      })}
    </ul>
  );
}

/** The scale, in English with Vietnamese below. */
export function ScaleNote() {
  return (
    <p className="text-xs text-mute">
      Not yet · Developing · Met (reached the course target) · Above
      <br />
      Chưa đạt · Đang tiến bộ · Đạt (đạt mục tiêu khóa học) · Vượt mục tiêu
    </p>
  );
}
