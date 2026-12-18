"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { stateLabel, useBusy, useFormAction } from "@/lib/use-action";

type Result = { ok?: string; error?: string } | undefined;
type Draft = { text?: string; ai?: boolean; error?: string };

/** A small "✨ Draft with AI" button: runs the action, the caller puts the text where it belongs. */
function AiDraft({ onDraft, label, disabled }: { onDraft: () => Promise<Draft>; label: string; disabled?: boolean }) {
  const [pending, start, done] = useBusy();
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
            return r;
          })
        }
      >
        {stateLabel(pending, done, label, "Writing…", "Written")}
      </button>
      {msg && <span className="text-xs text-mute">{msg}</span>}
    </span>
  );
}

export type PickOption = { value: string; label: string; group: string };
type OwnDraft = { title?: string; text?: string; ai?: boolean; error?: string };

const OWN_SKILLS = [
  ["writing", "Writing"],
  ["speaking", "Speaking"],
  ["reading", "Reading"],
  ["listening", "Listening"],
] as const;

/**
 * Class page: set work in one place. Tabs pick from the bank (a Core English unit, a Library lesson, an IELTS
 * Writing question, a Speaking set, a Reading or Listening test); the last is the teacher's own task, typed or drafted with AI.
 */
export function AssignWorkForm({
  action,
  draft,
  draftOwn,
  options,
  isAdmin = false,
  emailNote = "",
}: {
  action: (prev: unknown, f: FormData) => Promise<Result>;
  draft: (picked: string, due: string) => Promise<Draft>;
  draftOwn: (topic: string, skill: string) => Promise<OwnDraft>;
  options: PickOption[];
  isAdmin?: boolean;
  /** Who has an email for tasks, e.g. "2 of 12 students have no email yet (…)". */
  emailNote?: string;
}) {
  const [state, formAction, pending, done] = useFormAction(action, undefined);
  const [kind, setKind] = useState<"course" | "lesson" | "writing" | "speaking" | "reading" | "listening" | "own">("course");
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState("");
  const [due, setDue] = useState("");
  // Start every task with a deadline (one week ahead, 9 PM Vietnam time); the teacher can change or clear it.
  useEffect(() => setDue((d) => d || defaultDue()), []);
  const [note, setNote] = useState("");
  // My own task
  const [title, setTitle] = useState("");
  const [skill, setSkill] = useState("writing");
  const [maxScore, setMaxScore] = useState("10");
  const [ownText, setOwnText] = useState("");
  const [topic, setTopic] = useState("");
  const [aiBusy, startAi, aiBusyDone] = useBusy();
  const [aiMsg, setAiMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const own = kind === "own";

  const list = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return options.filter((o) => o.value.startsWith(`${kind}:`) && words.every((w) => `${o.label} ${o.group}`.toLowerCase().includes(w)));
  }, [options, kind, q]);
  const groups = [...new Set(list.map((o) => o.group))];

  const writeWithAi = () =>
    startAi(async () => {
      setAiMsg(null);
      const r = await draftOwn(topic, skill);
      if (r.title) setTitle(r.title);
      if (r.text) setOwnText(r.text);
      setAiMsg(r.text ? { ok: true, text: "Drafted by AI. Read it, change anything you like, then press “Set this task”. Nothing is sent until you do." } : { ok: false, text: r.error ?? "The AI could not write a draft. Type the task yourself below." });
    });

  return (
    <form onSubmit={formAction} className="grid gap-4 rounded-3xl border-2 border-dashed border-ink/40 p-5">
      <div>
        <p className="font-display text-lg font-bold">Set work</p>
        <p className="text-sm text-mute">
          Pick a Core English unit, a lesson, an IELTS Writing question, a Speaking set or a full Reading or Listening test from the website&apos;s bank (results come back to you by themselves: lesson scores when students press Check, Writing and Speaking with the AI examiner&apos;s band, Reading and Listening tests with the band and every answer), or make your own task.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Kind of work">
        {(
          [
            ["course", "📘 Course unit"],
            ["lesson", "📰 Lesson"],
            ["writing", "✍️ IELTS Writing"],
            ["speaking", "🎤 IELTS Speaking"],
            ["reading", "📖 IELTS Reading test"],
            ["listening", "🎧 IELTS Listening test"],
            ["own", "✏️ My own task"],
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
        {isAdmin && (kind === "writing" || kind === "speaking") && (
          <Link href="/admin/ielts/new" className="ml-auto text-sm font-bold text-brand-700 underline">
            + Add a new question to the bank
          </Link>
        )}
      </div>
      {own ? (
        <>
          <input type="hidden" name="mode" value="own" />
          <div className="space-y-2 rounded-2xl bg-paper p-4">
            <label className="label" htmlFor="aw-topic">Topic or idea for the AI (optional)</label>
            <div className="flex flex-wrap gap-2">
              <input
                id="aw-topic"
                className="input min-w-0 flex-1"
                value={topic}
                maxLength={300}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    if (topic.trim().length >= 3 && !aiBusy) writeWithAi();
                  }
                }}
                placeholder="e.g. a holiday email to a friend, city vs countryside, healthy eating"
              />
              <button type="button" className="btn-soft shrink-0" disabled={aiBusy || topic.trim().length < 3} onClick={writeWithAi}>
                {stateLabel(aiBusy, aiBusyDone, "✨ Write with AI", "Writing…", "Written")}
              </button>
            </div>
            <p className="text-xs text-mute">The AI writes a title, the question and instructions at this class&apos;s level for the skill you choose. You check and edit everything before saving.</p>
            {aiMsg && <p className={`rounded-xl p-2.5 text-sm font-semibold ${aiMsg.ok ? "bg-lime-100" : "bg-butter-300/60"}`}>{aiMsg.text}</p>}
          </div>
          <div className="grid gap-3 sm:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="label" htmlFor="aw-title">Title</label>
              <input id="aw-title" className="input" name="title" required maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Writing – An email about your weekend" />
            </div>
            <div>
              <label className="label" htmlFor="aw-skill">Skill</label>
              <select id="aw-skill" className="input" name="skill" value={skill} onChange={(e) => setSkill(e.target.value)}>
                {OWN_SKILLS.map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="aw-own-max">Marked out of</label>
              <input id="aw-own-max" className="input" name="max_score" type="number" min={1} max={100} value={maxScore} onChange={(e) => setMaxScore(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="aw-own-text">Question and instructions for students</label>
            <textarea id="aw-own-text" className="input mt-1 h-44" name="instructions" required value={ownText} onChange={(e) => setOwnText(e.target.value)} placeholder="The question or task, what to include, how long, which materials to use…" />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor="aw-own-due">Deadline (Vietnam time)</label>
              <input id="aw-own-due" className="input" name="due_at" type="datetime-local" value={due} onChange={(e) => setDue(e.target.value)} />
              <DueQuick set={setDue} />
            </div>
            <p className="self-end text-sm text-mute sm:col-span-2">Students hand in their work on the task page; you mark it and write feedback.</p>
          </div>
        </>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
            <div>
              <label className="label" htmlFor="aw-search">Search</label>
              <input id="aw-search" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={kind === "course" ? "e.g. B1, unit 3, review" : kind === "lesson" ? "e.g. B1, climate, food" : kind === "reading" || kind === "listening" ? "e.g. Band 6, test 12, museum" : "e.g. education, bar chart, hometown"} />
            </div>
            <div>
              <label className="label" htmlFor="aw-item">{kind === "course" ? "Unit" : kind === "lesson" ? "Lesson" : kind === "writing" ? "Question" : kind === "reading" || kind === "listening" ? "Test" : "Speaking set"} ({list.length})</label>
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
              <DueQuick set={setDue} />
            </div>
            {kind === "lesson" || kind === "course" ? (
              <div>
                <label className="label" htmlFor="aw-max">Marked out of</label>
                <input id="aw-max" className="input" name="max_score" type="number" min={1} max={100} defaultValue={10} />
              </div>
            ) : (
              <p className="self-end text-sm text-mute">{kind === "reading" || kind === "listening" ? "Marked out of 9: the band from the student's score out of 40, worked out by the site." : "Marked out of 9 (the IELTS band)."}</p>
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
        </>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <div className="min-w-0 flex-1 space-y-1">
          <label className="flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" name="email" className="h-4 w-4" /> Also email it to the students
          </label>
          {emailNote && <p className="text-xs text-mute" data-email-note>{emailNote}</p>}
        </div>
        <button className="btn ml-auto" disabled={pending || (own ? !title.trim() || !ownText.trim() : !picked)}>{stateLabel(pending, done, "Set this task", "Setting…", "Set")}</button>
      </div>
      {state?.ok && <p className="rounded-xl bg-lime-100 p-3 text-sm font-semibold">✓ {state.ok}</p>}
      {state?.error && <p className="rounded-xl bg-rose-100 p-3 text-sm font-semibold">{state.error}</p>}
    </form>
  );
}

/** Task page: edit the note for students (with AI) and optionally email it. */
export function TaskNoteEditor({ action, draft, initial }: { action: (prev: unknown, f: FormData) => Promise<Result>; draft: () => Promise<Draft>; initial: string }) {
  const [state, formAction, pending, done] = useFormAction(action, undefined);
  const [note, setNote] = useState(initial);
  return (
    <form onSubmit={formAction} className="space-y-2">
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
        <button className="btn-soft ml-auto" disabled={pending}>{stateLabel(pending, done, "Save note", "Saving…", "Saved")}</button>
      </div>
      {state?.ok && <p className="text-sm font-semibold text-lime-700">✓ {state.ok}</p>}
      {state?.error && <p className="text-sm font-semibold text-rose-500">{state.error}</p>}
    </form>
  );
}

/** A button that runs an action (send emails) and shows the result. */
export function ActionButton({ run, children, className = "btn-soft", confirmText }: { run: () => Promise<Result>; children: React.ReactNode; className?: string; confirmText?: string }) {
  const [pending, start, done] = useBusy();
  const [res, setRes] = useState<Result>();
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        className={className}
        disabled={pending}
        onClick={() => {
          if (confirmText && !confirm(confirmText)) return;
          start(async () => {
            const r = await run();
            setRes(r);
            return r;
          });
        }}
      >
        {stateLabel(pending, done, children, "Sending…", "Sent")}
      </button>
      {res?.ok && <span className="text-xs font-semibold text-lime-700">✓ {res.ok}</span>}
      {res?.error && <span className="text-xs font-semibold text-rose-500">{res.error}</span>}
    </span>
  );
}

/** "YYYY-MM-DDTHH:mm" in Vietnam time, `days` from today at 21:00. */
function defaultDue(days = 7) {
  const vn = new Date(Date.now() + 7 * 3_600_000 + days * 86_400_000);
  return `${vn.toISOString().slice(0, 10)}T21:00`;
}

function DueQuick({ set }: { set: (v: string) => void }) {
  return (
    <div className="mt-1.5 flex flex-wrap gap-1.5 text-xs">
      {[
        ["3 days", 3],
        ["1 week", 7],
        ["2 weeks", 14],
      ].map(([label, d]) => (
        <button key={label} type="button" className="chip" onClick={() => set(defaultDue(Number(d)))}>
          {label}
        </button>
      ))}
      <button type="button" className="chip" onClick={() => set("")}>
        No deadline
      </button>
    </div>
  );
}
