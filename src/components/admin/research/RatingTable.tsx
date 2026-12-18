"use client";

import { useState } from "react";
import { saveRating } from "@/app/admin/research/actions";
import type { Sample } from "@/lib/growth/research-types";
import { stateLabel, useFormAction } from "@/lib/use-action";

type Result = { ok?: string; error?: string } | undefined;
const BANDS = Array.from({ length: 19 }, (_, i) => (i / 2).toFixed(1)).reverse();

function Row({ s, blind }: { s: Sample; blind: boolean }) {
  const [state, submit, busy, done] = useFormAction<Result>(saveRating, undefined);
  const val = (n: number | null) => (n === null ? "" : n.toFixed(1));
  return (
    <tr className="border-t border-line">
      <td className="py-2 pr-3 font-mono font-bold">{s.code}</td>
      {!blind && <td className="py-2 pr-3 text-center font-semibold">{s.ai_band === null ? "–" : s.ai_band.toFixed(1)}</td>}
      <td className="py-2" colSpan={3}>
        <form onSubmit={submit} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="id" value={s.id} />
          <select name="rater1_band" aria-label={`Rater 1 band for ${s.code}`} defaultValue={val(s.rater1_band)} className="rounded-lg border-2 border-ink px-2 py-1 text-sm">
            <option value="">R1 –</option>
            {BANDS.map((b) => <option key={b} value={b}>R1 {b}</option>)}
          </select>
          <select name="rater2_band" aria-label={`Rater 2 band for ${s.code}`} defaultValue={val(s.rater2_band)} className="rounded-lg border-2 border-ink px-2 py-1 text-sm">
            <option value="">R2 –</option>
            {BANDS.map((b) => <option key={b} value={b}>R2 {b}</option>)}
          </select>
          <input name="notes" defaultValue={s.notes ?? ""} maxLength={1000} placeholder="Note" className="min-w-32 flex-1 rounded-lg border-2 border-ink px-2 py-1 text-sm" />
          <button className="btn-soft" disabled={busy}>{stateLabel(busy, done, "Save", "…", "Saved")}</button>
          {state?.error && <span className="text-xs font-semibold text-rose-500">{state.error}</span>}
        </form>
      </td>
    </tr>
  );
}

/**
 * Enter the two raters' bands from their marking sheets. "Blind" (on by default) hides the AI band, so the
 * person typing is never nudged by it; turn it off only when checking the data with the adviser.
 */
export default function RatingTable({ samples }: { samples: Sample[] }) {
  const [blind, setBlind] = useState(true);
  const [filter, setFilter] = useState<"todo" | "all">("todo");
  const shown = samples.filter((s) => filter === "all" || s.rater1_band === null || s.rater2_band === null);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <label className="inline-flex items-center gap-2 font-semibold"><input type="checkbox" checked={blind} onChange={(e) => setBlind(e.target.checked)} /> Blind: hide AI bands</label>
        <label className="inline-flex items-center gap-2">
          Show
          <select value={filter} onChange={(e) => setFilter(e.target.value as "todo" | "all")} className="rounded-lg border-2 border-ink px-2 py-1">
            <option value="todo">Still to rate ({samples.filter((s) => s.rater1_band === null || s.rater2_band === null).length})</option>
            <option value="all">All ({samples.length})</option>
          </select>
        </label>
      </div>
      {shown.length === 0 ? (
        <p className="mt-4 rounded-2xl border-2 border-dashed border-line p-4 text-center text-sm text-mute">{samples.length ? "Every script has both bands. Agreement is under Reports." : "No scripts in the study yet."}</p>
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-mute uppercase">
              <tr><th className="py-2 pr-3">Code</th>{!blind && <th className="py-2 pr-3 text-center">AI band</th>}<th className="py-2" colSpan={3}>Rater 1 · Rater 2 · Note</th></tr>
            </thead>
            <tbody>{shown.slice(0, 200).map((s) => <Row key={s.id} s={s} blind={blind} />)}</tbody>
          </table>
          {shown.length > 200 && <p className="mt-2 text-xs text-mute">Showing the first 200. Save these and the next ones appear.</p>}
        </div>
      )}
    </div>
  );
}
