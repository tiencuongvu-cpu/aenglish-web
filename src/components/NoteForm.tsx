"use client";

import { useActionState, useEffect, useRef } from "react";

type State = { ok?: string; error?: string } | undefined;

const STARTERS: Record<string, string[]> = {
  praise: ["Brilliant work on your last answer: ", "I'm really proud of how you ", "Great progress this week! "],
  advice: ["To reach the next band, focus on ", "Before you speak, try to ", "In your next essay, "],
  reminder: ["Don't forget: ", "Please finish ", "Remember to practise "],
};

/** Teacher note for a student: advice, a reminder or praise, shown on the student's dashboard. */
export default function NoteForm({ action, firstName }: { action: (prev: State, f: FormData) => Promise<State>; firstName: string }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const form = useRef<HTMLFormElement>(null);
  const text = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (state?.ok) form.current?.reset();
  }, [state]);
  return (
    <form ref={form} action={formAction} className="space-y-3">
      <fieldset className="flex flex-wrap gap-2">
        <legend className="label">Type of note</legend>
        {([["praise", "🎉 Praise"], ["advice", "💡 Advice"], ["reminder", "⏰ Reminder"]] as const).map(([v, l]) => (
          <label key={v} className="chip cursor-pointer has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white">
            <input type="radio" name="kind" value={v} defaultChecked={v === "advice"} className="sr-only" /> {l}
          </label>
        ))}
      </fieldset>
      <label className="block">
        <span className="label">Your note to {firstName} (in English)</span>
        <textarea ref={text} name="body" required maxLength={2000} className="input min-h-28" placeholder={`e.g. Great progress, ${firstName}! Next, add one example to every Part 3 answer.`} />
      </label>
      <p className="flex flex-wrap gap-1.5 text-xs">
        <span className="font-bold text-mute">Quick start:</span>
        {Object.values(STARTERS).flat().map((t) => (
          <button key={t} type="button" className="rounded-full border border-line bg-white px-2 py-0.5 hover:border-ink" onClick={() => { if (text.current) { text.current.value = t; text.current.focus(); } }}>{t.trim()}</button>
        ))}
      </p>
      <button className="btn" disabled={pending}>{pending ? "Saving…" : "Save note"}</button>
      {state?.ok && <p className="text-sm font-semibold text-lime-700">{state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
    </form>
  );
}
