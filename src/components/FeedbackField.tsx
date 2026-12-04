"use client";

import { useRef, useState } from "react";

/** Ready-made comments a teacher can click to add, grouped by what they are about. */
const BANK: Record<string, string[]> = {
  Praise: ["Excellent work!", "Great improvement since last time.", "Your ideas are clear and well organised.", "Very fluent and natural."],
  Ideas: ["Add a specific example to each paragraph.", "Answer the exact question in the task.", "Make your position clear in the introduction."],
  Language: ["Check your verb tenses.", "Try a few more complex sentences (e.g. relative clauses).", "Use the topic vocabulary from this week's lesson.", "Watch subject–verb agreement."],
  Speaking: ["Use linking phrases like 'on the other hand'.", "Slow down a little and pause between ideas.", "Work on word stress in longer words.", "Extend your answer with a reason and an example (PEEL)."],
  "Next step": ["Rewrite your introduction using this feedback.", "Record your answer again and compare.", "Review this week's materials, then try again."],
};

export default function FeedbackField({ name = "feedback", defaultValue = "" }: { name?: string; defaultValue?: string }) {
  const [value, setValue] = useState(defaultValue);
  const [group, setGroup] = useState<string>("Praise");
  const ref = useRef<HTMLTextAreaElement>(null);

  function add(c: string) {
    setValue((v) => (v.trim() ? `${v.trim()} ${c}` : c));
    ref.current?.focus();
  }

  return (
    <div>
      <label className="label">Feedback</label>
      <textarea ref={ref} className="input h-28" name={name} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Write a comment, or click the ready-made comments below" />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {Object.keys(BANK).map((g) => (
          <button key={g} type="button" onClick={() => setGroup(g)} className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-bold ${group === g ? "bg-ink text-paper" : "bg-paper-2 hover:bg-line"}`}>
            {g}
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {BANK[group].map((c) => (
          <button key={c} type="button" onClick={() => add(c)} className="cursor-pointer rounded-lg border border-line bg-white px-2.5 py-1 text-left text-xs font-semibold hover:border-ink hover:bg-lime-100">
            + {c}
          </button>
        ))}
      </div>
    </div>
  );
}
