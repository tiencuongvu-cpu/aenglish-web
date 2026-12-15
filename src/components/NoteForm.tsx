"use client";

import { useEffect, useState } from "react";
import AiTextHelper from "@/components/ai/AiTextHelper";
import { stateLabel, useFormAction } from "@/lib/use-action";

type State = { ok?: string; error?: string } | undefined;
type Kind = "praise" | "advice" | "reminder";

const STARTERS: Record<string, string[]> = {
  praise: ["Brilliant work on your last answer: ", "I'm really proud of how you ", "Great progress this week! "],
  advice: ["To reach the next band, focus on ", "Before you speak, try to ", "In your next essay, "],
  reminder: ["Don't forget: ", "Please finish ", "Remember to practise "],
};

/**
 * Teacher note for a student: advice, a reminder or praise, shown on the student's dashboard.
 * With studentId, "✨ Draft with AI" writes the note from the student's progress summary and results.
 */
export default function NoteForm({ action, firstName, studentId }: { action: (prev: State, f: FormData) => Promise<State>; firstName: string; studentId?: string }) {
  const [state, formAction, pending, done] = useFormAction(action, undefined, { reset: true });
  const [kind, setKind] = useState<Kind>("advice");
  const [body, setBody] = useState("");
  useEffect(() => {
    if (state?.ok) setBody("");
  }, [state]);
  return (
    <form onSubmit={formAction} className="space-y-3">
      <fieldset className="flex flex-wrap gap-2">
        <legend className="label">Type of note</legend>
        {([["praise", "🎉 Praise"], ["advice", "💡 Advice"], ["reminder", "⏰ Reminder"]] as const).map(([v, l]) => (
          <label key={v} className="chip cursor-pointer has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white">
            <input type="radio" name="kind" value={v} checked={kind === v} onChange={() => setKind(v)} className="sr-only" /> {l}
          </label>
        ))}
      </fieldset>
      <div>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <label className="label" htmlFor="note-body">Your note to {firstName} (in English)</label>
          {studentId && (
            <AiTextHelper
              request={(brief, current) => ({ op: "note", studentId, noteKind: kind, brief, current })}
              getCurrent={() => body}
              onUse={setBody}
              briefPlaceholder={`What do you want to tell ${firstName}? (optional, e.g. "well done on the essay")`}
            />
          )}
        </div>
        <textarea id="note-body" name="body" required maxLength={2000} className="input min-h-28" value={body} onChange={(e) => setBody(e.target.value)} placeholder={`e.g. Great progress, ${firstName}! Next, add one example to every Part 3 answer.`} />
        {studentId && <p className="mt-1 text-xs text-mute">The AI uses {firstName}&apos;s progress summary, latest bands and lessons. Choose the type of note first.</p>}
      </div>
      <p className="flex flex-wrap gap-1.5 text-xs">
        <span className="font-bold text-mute">Quick start:</span>
        {STARTERS[kind].map((t) => (
          <button key={t} type="button" className="rounded-full border border-line bg-white px-2 py-0.5 hover:border-ink" onClick={() => setBody(t)}>{t.trim()}</button>
        ))}
      </p>
      <button className="btn" disabled={pending}>{stateLabel(pending, done, "Save note", "Saving…", "Saved")}</button>
      {state?.ok && <p className="text-sm font-semibold text-lime-700">{state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
    </form>
  );
}
