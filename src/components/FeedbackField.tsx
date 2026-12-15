"use client";

import { useEffect, useRef, useState } from "react";
import { myComments, removeComment, saveComment, type MyComment } from "@/app/teacher/comment-actions";
import { stateLabel, useBusy } from "@/lib/use-action";

const MY = "My comments";

/** Ready-made comments a teacher can click to add, grouped by what they are about. */
const BANK: Record<string, string[]> = {
  Praise: ["Excellent work!", "Great improvement since last time.", "Your ideas are clear and well organised.", "Very fluent and natural."],
  Ideas: ["Add a specific example to each paragraph.", "Answer the exact question in the task.", "Make your position clear in the introduction."],
  Language: ["Check your verb tenses.", "Try a few more complex sentences (e.g. relative clauses).", "Use the topic vocabulary from this week's lesson.", "Watch subject–verb agreement."],
  Speaking: ["Use linking phrases like 'on the other hand'.", "Slow down a little and pause between ideas.", "Work on word stress in longer words.", "Extend your answer with a reason and an example (PEEL)."],
  "Next step": ["Rewrite your introduction using this feedback.", "Record your answer again and compare.", "Review this week's materials, then try again."],
};

export default function FeedbackField({
  name = "feedback",
  defaultValue = "",
  draft,
}: {
  name?: string;
  defaultValue?: string;
  /** Optional: asks the AI for a feedback comment (keeps the teacher's own words as a starting point). */
  draft?: (current: string) => Promise<{ text?: string; ai?: boolean; error?: string }>;
}) {
  const [value, setValue] = useState(defaultValue);
  const [drafting, start, draftingDone] = useBusy();
  const [msg, setMsg] = useState("");
  const [group, setGroup] = useState<string>("Praise");
  const ref = useRef<HTMLTextAreaElement>(null);
  const [mine, setMine] = useState<MyComment[] | null>(null);
  const [saving, startSave, savingDone] = useBusy();

  useEffect(() => {
    myComments().then(setMine).catch(() => setMine([]));
  }, []);

  /** Saves the selected words, or the whole comment when nothing is selected. */
  function keep() {
    const el = ref.current;
    const picked = el && el.selectionEnd > el.selectionStart ? value.slice(el.selectionStart, el.selectionEnd) : value;
    startSave(async () => {
      const r = await saveComment(picked);
      if (r.list) {
        setMine(r.list);
        setGroup(MY);
        setMsg("Saved to My comments. Click it next time to add it.");
      } else setMsg(r.error ?? "Could not save.");
      return r;
    });
  }

  function add(c: string) {
    setValue((v) => (v.trim() ? `${v.trim()} ${c}` : c));
    ref.current?.focus();
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <label className="label">Feedback</label>
        {draft && (
          <button
            type="button"
            className="btn-soft min-h-8 px-3 text-xs"
            disabled={drafting}
            onClick={() =>
              start(async () => {
                setMsg("");
                const r = await draft(value);
                if (r.text) setValue(r.text);
                setMsg(r.error ?? (r.ai === false ? "Ready-made comment (the AI is busy or not set up). Edit it as you like." : "Drafted by AI from the student's work. Read and edit it before you send."));
              })
            }
          >
            {drafting ? "Writing…" : draftingDone ? "✓ Drafted" : value.trim() ? "✨ Improve with AI" : "✨ Draft with AI"}
          </button>
        )}
      </div>
      {msg && <p className="mb-1 text-xs text-mute">{msg}</p>}
      <textarea ref={ref} className="input h-28" name={name} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Write a comment, or click the ready-made comments below" />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {[MY, ...Object.keys(BANK)].map((g) => (
          <button key={g} type="button" onClick={() => setGroup(g)} className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-bold ${group === g ? "bg-ink text-paper" : "bg-paper-2 hover:bg-line"}`}>
            {g}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {group === MY ? (
          <>
            {(mine ?? []).map((c) => (
              <span key={c.id} className="inline-flex items-stretch overflow-hidden rounded-lg border border-line bg-white text-xs font-semibold">
                <button type="button" onClick={() => add(c.body)} className="cursor-pointer px-2.5 py-1 text-left hover:bg-lime-100">
                  + {c.body}
                </button>
                <button
                  type="button"
                  aria-label={`Remove "${c.body}" from My comments`}
                  title="Remove from My comments"
                  onClick={() => startSave(async () => { const r = await removeComment(c.id); if (r.list) setMine(r.list); })}
                  className="cursor-pointer border-l border-line px-2 text-mute hover:bg-rose-100 hover:text-rose-500"
                >
                  ×
                </button>
              </span>
            ))}
            {mine && !mine.length && <p className="text-xs text-mute">No saved comments yet. Write a comment you use often, then press Save to My comments.</p>}
          </>
        ) : (
          BANK[group].map((c) => (
            <button key={c} type="button" onClick={() => add(c)} className="cursor-pointer rounded-lg border border-line bg-white px-2.5 py-1 text-left text-xs font-semibold hover:border-ink hover:bg-lime-100">
              + {c}
            </button>
          ))
        )}
      </div>
      <button type="button" onClick={keep} disabled={saving || !value.trim()} className="mt-2 cursor-pointer text-xs font-bold text-brand underline-offset-2 hover:underline disabled:cursor-default disabled:opacity-40">
        {stateLabel(saving, savingDone, "★ Save to My comments", "Saving…", "Saved")} <span className="font-normal text-mute">(select words to save just those)</span>
      </button>
    </div>
  );
}
