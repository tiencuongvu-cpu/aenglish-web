import { formView, ratingLabel, ratingSummary, type EntryRow } from "@/lib/assessment-entries";

/**
 * The teacher's filled-in assessment forms, for the student and the parent (Vu, 17 Dec 2026).
 * English first, Vietnamese below, as for every student and parent guide.
 */
export default function AssessmentList({ rows, compact = false }: { rows: EntryRow[]; compact?: boolean }) {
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
            {Object.keys(r.ratings).length > 0 && <p className="mt-1 text-sm font-semibold">{ratingSummary(r.ratings)}</p>}
            {!compact && Object.keys(r.ratings).length > 0 && (
              <ul className="mt-1 grid gap-x-4 text-sm text-ink-2 sm:grid-cols-2">
                {Object.entries(r.ratings).map(([id, n]) => (
                  <li key={id}>{labels.get(id) ?? id}: <strong>{ratingLabel(n)}</strong></li>
                ))}
              </ul>
            )}
            {r.overall && <p className="mt-1 text-sm"><strong>Overall:</strong> {r.overall}</p>}
            {r.next_step && <p className="text-sm"><strong>Next step:</strong> {r.next_step}</p>}
            {r.comment && <p className="mt-1 text-sm leading-6 whitespace-pre-wrap">“{r.comment}”</p>}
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
