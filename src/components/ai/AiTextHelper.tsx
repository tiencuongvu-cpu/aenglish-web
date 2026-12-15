"use client";

import { useState } from "react";
import { aiContent, type AiRequest, type AiResponse } from "@/app/content-ai-actions";
import { useBusy } from "@/lib/use-action";

type Done = Extract<AiResponse, { ok: true }>;

/**
 * A small "✨ Draft / Improve with AI" helper for one text box (teacher notes, site text).
 * Optional "what do you want?" line → the AI's text in a preview → "Use this" puts it in the box
 * (asking first if the box already has text). Nothing is saved until the person saves the form.
 */
export default function AiTextHelper({
  request,
  getCurrent,
  onUse,
  draftLabel = "✨ Draft with AI",
  improveLabel = "✨ Improve with AI",
  briefPlaceholder = "What do you want to say? (optional)",
  compact = false,
}: {
  /** Builds the request from the optional instruction and the box's current text. */
  request: (brief: string, current: string) => AiRequest;
  getCurrent: () => string;
  onUse: (text: string) => void;
  draftLabel?: string;
  improveLabel?: string;
  briefPlaceholder?: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [brief, setBrief] = useState("");
  const [result, setResult] = useState<Done | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useBusy();
  const [hasText, setHasText] = useState(false);

  function run() {
    setError("");
    start(async () => {
      const r = await aiContent(request(brief, getCurrent()));
      if (!r.ok) {
        setError(r.error);
        setResult(null);
      } else if (!r.body.trim()) {
        setError(r.notes[0] ?? "No suggestion this time. Try again in a minute.");
        setResult(null);
      } else setResult(r);
    });
  }

  function use() {
    if (!result) return;
    if (getCurrent().trim() && !confirm("Replace the text in the box with this version?")) return;
    onUse(result.body);
    setResult(null);
    setOpen(false);
    setBrief("");
  }

  if (!open)
    return (
      <button
        type="button"
        className={compact ? "rounded-full border border-ink/30 bg-white px-2.5 py-0.5 text-xs font-bold hover:bg-lilac-100" : "btn-soft min-h-8 px-3 text-xs"}
        onClick={() => {
          setHasText(!!getCurrent().trim());
          setOpen(true);
        }}
      >
        {getCurrent().trim() ? improveLabel : draftLabel}
      </button>
    );

  return (
    <div className="mt-2 space-y-2 rounded-2xl border-2 border-dashed border-ink/40 bg-lilac-100/60 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <input className="input min-h-10 flex-1 py-1.5 text-sm" value={brief} onChange={(e) => setBrief(e.target.value)} placeholder={briefPlaceholder} maxLength={400} aria-label="What you want" />
        <button type="button" className="btn min-h-10 px-4 text-sm" disabled={pending} onClick={run}>
          {pending ? "Writing…" : hasText ? "✨ Improve" : "✨ Draft"}
        </button>
        <button type="button" className="text-xs font-bold text-mute underline" onClick={() => setOpen(false)}>Close</button>
      </div>
      {error && <p className="text-sm font-semibold text-rose-500">{error}</p>}
      {result && (
        <div className="space-y-2 rounded-xl bg-white p-3">
          <p className="text-xs font-bold text-mute">{result.ai ? "✨ AI suggestion: read it before you use it" : "Ready-made text"}</p>
          {result.notes.length > 0 && <p className={`rounded-lg p-2 text-xs ${result.ai ? "bg-butter-100" : "bg-rose-100"}`}>{result.notes.join(" ")}</p>}
          <p className="text-sm leading-6 whitespace-pre-wrap">{result.body}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-lime min-h-9 px-4 text-sm" onClick={use}>Use this</button>
            <button type="button" className="btn-soft" disabled={pending} onClick={run}>Try again</button>
            <button type="button" className="btn-ghost min-h-9 px-4 text-sm" onClick={() => setResult(null)}>Discard</button>
          </div>
        </div>
      )}
    </div>
  );
}
