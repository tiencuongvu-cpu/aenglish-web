"use client";

import { useState } from "react";
import { fmtVnShort, fromVn, isScheduled, vnParts, vnToday, type PublishMode } from "@/lib/schedule";

const MODES: [PublishMode, string, string][] = [
  ["draft", "Draft", "Hidden. Only you can see it."],
  ["now", "Publish now", "On the website as soon as you save."],
  ["schedule", "Schedule", "Goes live by itself at the day and time you pick."],
];

/**
 * The post editor's "when" choice: Draft / Publish now / Schedule, with a Vietnam date and time.
 * Sends mode, date and time with the editor's form (savePostAdmin reads them with publishFields()).
 */
export default function PublishChoice({ published, publishedAt }: { published: boolean; publishedAt: string | null }) {
  const [mode, setMode] = useState<PublishMode>(() => (!published ? "draft" : isScheduled({ published, published_at: publishedAt }) ? "schedule" : "now"));
  const start = publishedAt ? vnParts(publishedAt) : null;
  const [date, setDate] = useState(start?.date ?? "");
  const [time, setTime] = useState(start?.hh ?? "07:00");
  const at = date ? fromVn(date, time) : null;
  const today = vnToday();

  const dateLabel = mode === "schedule" ? "Go live on" : mode === "now" ? "Date shown" : "Planned date (for the calendar)";
  let note = "";
  if (mode === "schedule") note = at ? (Date.parse(at) > Date.now() ? `Goes live ${fmtVnShort(at)} (Vietnam time). Nobody sees it before then.` : "That time has passed: pick a later time.") : "Pick a day and a time.";
  if (mode === "now") note = date && date > today ? "A future date can't be shown now: choose Schedule for that." : date ? "Live now, dated as above." : "Live now, dated today.";
  if (mode === "draft") note = date ? "Stays hidden. It shows on its day in the content calendar." : "Stays hidden until you publish it.";

  return (
    <fieldset className="flex flex-1 flex-wrap items-center gap-x-4 gap-y-2">
      <legend className="sr-only">When should it be on the website?</legend>
      <input type="hidden" name="mode" value={mode} />
      <div className="inline-flex rounded-full border-2 border-ink bg-paper p-0.5 text-sm font-bold" role="radiogroup" aria-label="Publish">
        {MODES.map(([m, label, help]) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={mode === m}
            title={help}
            onClick={() => setMode(m)}
            className={`rounded-full px-3.5 py-1.5 ${mode === m ? (m === "draft" ? "bg-butter-300" : m === "now" ? "bg-lime-300" : "bg-sky-300") : "hover:bg-paper-2"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <label className="text-sm font-bold text-mute" htmlFor="pub-date">{dateLabel}</label>
        <input id="pub-date" type="date" name="date" value={date} onChange={(e) => setDate(e.target.value)} required={mode === "schedule"} className="input min-h-10 w-auto py-1.5" />
        <input type="time" name="time" value={time} onChange={(e) => setTime(e.target.value)} step={300} aria-label="Time (Vietnam)" className="input min-h-10 w-auto py-1.5" />
        {date && mode !== "schedule" && (
          <button type="button" onClick={() => setDate("")} className="text-xs font-bold text-mute underline hover:text-ink">clear</button>
        )}
      </div>
      <p className="basis-full text-xs font-semibold text-mute">{note}</p>
    </fieldset>
  );
}
