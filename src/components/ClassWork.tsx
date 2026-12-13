"use client";

import { useActionState, useMemo, useState, useTransition } from "react";

type Result = { ok?: string; error?: string } | undefined;
type Draft = { text?: string; ai?: boolean; error?: string };

/** A small "✨ Draft with AI" button: runs the action, the caller puts the text where it belongs. */
function AiDraft({ onDraft, label, disabled }: { onDraft: () => Promise<Draft>; label: string; disabled?: boolean }) {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState("");
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="btn-soft"
        disabled={pending || disabled}
        onClick={() =>
          start(async () => {
            setMsg("");
            const r = await onDraft();
            setMsg(r.error ?? (r.ai === false ? "Ready-made text (the AI is busy or not set up). Edit it as you like." : "Drafted by AI. Read and edit it before you send."));
          })
        }
      >
        {pending ? "Writing…" : label}
      </button>
      {msg && <span className="text-xs text-mute">{msg}</span>}
    </span>
  );
}

export type PickOption = { value: string; label: string; group: string };

/** Class page: set a Library lesson, an IELTS Writing question or an IELTS Speaking set as a task. */
export function AssignWorkForm({
  action,
  draft,
  options,
}: {
  action: (prev: unknown, f: FormData) => Promise<Result>;
  draft: (picked: string, due: string) => Promise<Draft>;
  options: PickOption[];
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [kind, setKind] = useState<"lesson" | "writing" | "speaking">("lesson");
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState("");
  const [due, setDue] = useState("");
  const [note, setNote] = useState("");

  const list = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return options.filter((o) => o.value.startsWith(`${kind}:`) && words.every((w) => `${o.label} ${o.group}`.toLowerCase().includes(w)));
  }, [options, kind, q]);
  const groups = [...new Set(list.map((o) => o.group))];

  return (
    <form action={formAction} className="grid gap-4 rounded-3xl border-2 border-dashed border-ink/40 p-5">
      <div>
        <p className="font-display text-lg font-bold">Set work from the library</p>
        <p className="text-sm text-mute">Lessons, IELTS Writing questions and Speaking sets already on the website. Results come back to you by themselves: lesson scores when students press Check, IELTS answers with the AI examiner&apos;s band.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kind of work">
        {(
          [
            ["lesson", "📰 Lesson"],
            ["writing", "✍️ IELTS Writing"],
            ["speaking", "🎤 IELTS Speaking"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={kind === k}
            onClick={() => {
              setKind(k);
              setPicked("");
            }}
            className={`rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold ${kind === k ? "bg-ink text-paper" : "bg-white hover:bg-lime-100"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
        <div>
          <label className="label" htmlFor="aw-search">Search</label>
          <input id="aw-search" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={kind === "lesson" ? "e.g. B1, climate, food" : "e.g. education, bar chart, hometown"} />
        </div>
        <div>
          <label className="label" htmlFor="aw-item">{kind === "lesson" ? "Lesson" : kind === "writing" ? "Question" : "Speaking set"} ({list.length})</label>
          <select id="aw-item" className="input" name="item" required value={picked} onChange={(e) => setPicked(e.target.value)}>
            <option value="" disabled>Choose…</option>
            {groups.map((g) => (
              <optgroup key={g} label={g}>
                {list.filter((o) => o.group === g).map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="aw-due">Deadline (Vietnam time)</label>
          <input id="aw-due" className="input" name="due_at" type="datetime-local" value={due} onChange={(e) => setDue(e.target.value)} />
        </div>
        {kind === "lesson" ? (
          <div>
            <label className="label" htmlFor="aw-max">Marked out of</label>
            <input id="aw-max" className="input" name="max_score" type="number" min={1} max={100} defaultValue={10} />
          </div>
        ) : (
          <p className="self-end text-sm text-mute">Marked out of 9 (the IELTS band).</p>
        )}
      </div>
      <div>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <label className="label" htmlFor="aw-note">Note for students</label>
          <AiDraft
            label="✨ Draft the note with AI"
            disabled={!picked}
            onDraft={async () => {
              const r = await draft(picked, due);
              if (r.text) setNote(r.text);
              return r;
            }}
          />
        </div>
        <textarea id="aw-note" className="input mt-1 h-32" name="instructions" value={note} onChange={(e) => setNote(e.target.value)} placeholder="What to do, how, and what a good answer looks like. Choose a lesson or question, then press “Draft the note with AI”." />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" name="email" className="h-4 w-4" /> Also email it to students who have an email address
        </label>
        <button className="btn ml-auto" disabled={pending || !picked}>{pending ? "Setting…" : "Set this task"}</button>
      </div>
      {state?.ok && <p className="rounded-xl bg-lime-100 p-3 text-sm font-semibold">✓ {state.ok}</p>}
      {state?.error && <p className="rounded-xl bg-rose-100 p-3 text-sm font-semibold">{state.error}</p>}
    </form>
  );
}

/** Task page: edit the note for students (with AI) and optionally email it. */
export function TaskNoteEditor({ action, draft, initial }: { action: (prev: unknown, f: FormData) => Promise<Result>; draft: () => Promise<Draft>; initial: string }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [note, setNote] = useState(initial);
  return (
    <form action={formAction} className="space-y-2">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <label className="label" htmlFor="tn">Note for students</label>
        <AiDraft
          label={note.trim() ? "✨ Rewrite with AI" : "✨ Draft with AI"}
          onDraft={async () => {
            const r = await draft();
            if (r.text) setNote(r.text);
            return r;
          }}
        />
      </div>
      <textarea id="tn" name="instructions" className="input h-32" value={note} onChange={(e) => setNote(e.target.value)} />
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" name="email" className="h-4 w-4" /> Email it to the class
        </label>
        <button className="btn-soft ml-auto" disabled={pending}>{pending ? "Saving…" : "Save note"}</button>
      </div>
      {state?.ok && <p className="text-sm font-semibold text-lime-700">✓ {state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
    </form>
  );
}

/** A button that runs an action (send emails) and shows the result. */
export function ActionButton({ run, children, className = "btn-soft", confirmText }: { run: () => Promise<Result>; children: React.ReactNode; className?: string; confirmText?: string }) {
  const [pending, start] = useTransition();
  const [res, setRes] = useState<Result>();
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        className={className}
        disabled={pending}
        onClick={() => {
          if (confirmText && !confirm(confirmText)) return;
          start(async () => setRes(await run()));
        }}
      >
        {pending ? "Sending…" : children}
      </button>
      {res?.ok && <span className="text-xs font-semibold text-lime-700">✓ {res.ok}</span>}
      {res?.error && <span className="text-xs font-semibold text-rose-500">{res.error}</span>}
    </span>
  );
}
