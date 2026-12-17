"use client";

import { saveTeacherScores } from "@/app/teacher/practice-actions";
import { stateLabel, useFormAction } from "@/lib/use-action";

/** The teacher's own band per criterion on a student's practice (Round 3). The AI estimate stays below. */
export function TeacherScoresForm({
  kind,
  id,
  criteria,
  initial,
  ai,
}: {
  kind: "writing" | "speaking";
  id: string;
  criteria: { key: string; label: string }[];
  initial: Record<string, number> | null;
  ai: Record<string, number | null>;
}) {
  const [state, action, pending, done] = useFormAction(saveTeacherScores.bind(null, kind, id), undefined);
  return (
    <form onSubmit={action} className="space-y-3 rounded-2xl border-2 border-ink bg-white p-4" data-teacher-scores-form>
      <div>
        <p className="font-bold">Your own bands</p>
        <p className="text-sm text-mute">Give a whole band for each criterion. The overall is worked out the same way as the AI estimate. Leave all four empty to remove them.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-4">
        {criteria.map((c) => (
          <label key={c.key} className="block">
            <span className="label">{c.label}</span>
            <select name={c.key} defaultValue={initial?.[c.key] == null ? "" : String(initial[c.key])} className="input mt-1">
              <option value="">–</option>
              {[9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map((b) => (
                <option key={b} value={b}>Band {b}</option>
              ))}
            </select>
            <span className="mt-1 block text-xs text-mute">AI: {ai[c.key] ?? "–"}</span>
          </label>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn btn-accent" disabled={pending}>{stateLabel(pending, done, "Save my bands", "Saving…", "Saved")}</button>
        {state?.ok && <p className="text-sm font-semibold text-lime-700" role="status">{state.ok}</p>}
        {state?.error && <p className="text-sm font-semibold text-rose-500" role="alert">{state.error}</p>}
      </div>
    </form>
  );
}
