"use client";
import { stateLabel, useFormAction } from "@/lib/use-action";


type State = { ok?: string; error?: string; warnings?: string[] } | undefined;
type Action = (prev: unknown, f: FormData) => Promise<State>;

export type TextField = { key: string; label: string; value: string; rows?: number };

/** Quick edit of the main texts (question, answers) without JSON. */
export function IeltsTextForm({ action, fields }: { action: Action; fields: TextField[] }) {
  const [state, formAction, pending, done] = useFormAction(action, undefined);
  return (
    <form onSubmit={formAction} className="space-y-4">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="label" htmlFor={f.key}>{f.label}</label>
          {f.rows && f.rows > 1 ? (
            <textarea id={f.key} name={f.key} className="input font-normal leading-7" rows={f.rows} defaultValue={f.value} />
          ) : (
            <input id={f.key} name={f.key} className="input" defaultValue={f.value} />
          )}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn" disabled={pending}>{stateLabel(pending, done, "Save changes", "Saving…", "Saved")}</button>
        {state?.ok && <span className="text-sm font-bold text-lime-700">✓ {state.ok}</span>}
        {state?.error && <span className="text-sm font-bold text-rose-500">{state.error}</span>}
      </div>
      <p className="text-xs text-mute">If you change an answer, check its &quot;Language to remember&quot; below: every quote there must still be in the answer.</p>
    </form>
  );
}

/** Advanced: the whole question as JSON (everything, including chart data and study notes). */
export function IeltsJsonForm({ action, json }: { action: Action; json: string }) {
  const [state, formAction, pending, done] = useFormAction(action, undefined);
  return (
    <form onSubmit={formAction} className="space-y-3">
      <textarea name="json" className="input min-h-[28rem] font-mono text-xs leading-5" defaultValue={json} spellCheck={false} />
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn" disabled={pending}>{stateLabel(pending, done, "Save everything", "Saving…", "Saved")}</button>
        {state?.ok && <span className="text-sm font-bold text-lime-700">✓ {state.ok}</span>}
        {state?.error && <span className="text-sm font-bold text-rose-500">{state.error}</span>}
      </div>
      {state?.warnings && state.warnings.length > 0 && (
        <ul className="ml-5 list-disc text-sm text-mute">
          {state.warnings.slice(0, 12).map((w) => <li key={w}>{w}</li>)}
        </ul>
      )}
    </form>
  );
}
