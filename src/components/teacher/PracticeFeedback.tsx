"use client";

import { useActionState } from "react";
import FeedbackField from "@/components/FeedbackField";
import { aiPracticeFeedback, savePracticeFeedback } from "@/app/teacher/practice-actions";

/** Teacher's box on a student's own Writing/Speaking practice: AI draft, edit, save, optional email. */
export function PracticeFeedbackForm({ kind, id, initial, student }: { kind: "writing" | "speaking"; id: string; initial: string; student: string }) {
  const [state, action, pending] = useActionState(savePracticeFeedback.bind(null, kind, id), undefined);
  return (
    <form action={action} className="space-y-3 rounded-2xl border-2 border-ink bg-white p-4" data-practice-feedback-form>
      <p className="font-bold">Your feedback to {student.split(" ").pop() || "the student"}</p>
      <FeedbackField defaultValue={initial} draft={(current) => aiPracticeFeedback(kind, id, current)} />
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" name="email" className="h-4 w-4" /> Also email it to the student
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn btn-accent" disabled={pending}>{pending ? "Saving…" : "Save feedback"}</button>
        {state?.ok && <p className="text-sm font-semibold text-lime-700" role="status">{state.ok}</p>}
        {state?.error && <p className="text-sm font-semibold text-rose-500" role="alert">{state.error}</p>}
      </div>
    </form>
  );
}
