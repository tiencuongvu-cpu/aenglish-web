"use client";

import { useState } from "react";
import { aiPromo } from "@/app/content-ai-actions";
import type { PromoDraft } from "@/lib/content-ai";
import { useBusy } from "@/lib/use-action";

/**
 * "✨ Write the banner with AI": a short brief in, a whole banner draft out (badge, headline,
 * yellow words, text, three points, button). "Use this" puts it in the form below; nothing is
 * saved or shown on the website until the admin presses Save.
 */
export default function PromoAiBox({
  current,
  onUse,
  initialBrief = "",
  useLabel = "Use this",
  useNote,
}: {
  current: string;
  onUse: (d: PromoDraft) => void | Promise<void>;
  initialBrief?: string;
  useLabel?: string;
  useNote?: string;
}) {
  const [brief, setBrief] = useState(initialBrief);
  const [draft, setDraft] = useState<PromoDraft | null>(null);
  const [msg, setMsg] = useState("");
  const [pending, start] = useBusy();

  function run() {
    setMsg("");
    setDraft(null);
    start(async () => {
      const r = await aiPromo(brief, current);
      if (!r.ok) return setMsg(r.error);
      if (!r.draft) return setMsg(r.notes[0] ?? "No suggestion this time. Try again in a minute.");
      setDraft(r.draft);
    });
  }

  return (
    <div className="rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50 p-4">
      <label className="label" htmlFor="promo-brief">✨ Write the banner with AI</label>
      <p className="mb-2 text-sm text-mute">Say in one or two sentences what to promote. The AI writes the headline, text, points and button, using only true facts about the site.</p>
      <textarea
        id="promo-brief"
        className="input h-20 leading-6"
        value={brief}
        onChange={(e) => setBrief(e.target.value)}
        placeholder="e.g. Promote the free IELTS Reading and Listening tests: instant band score and every answer explained. Friendly, exciting, for students."
      />
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-blue" onClick={run} disabled={pending || brief.trim().length < 8}>
          {pending ? "Writing…" : draft ? "✨ Try again" : "✨ Write it"}
        </button>
        {msg && <span className="text-sm font-semibold text-rose-500">{msg}</span>}
      </div>
      {draft && (
        <div className="mt-4 rounded-xl border border-line bg-white p-4 text-sm">
          <p className="text-xs font-extrabold tracking-[0.1em] text-mute uppercase">{draft.badge}</p>
          <p className="mt-1 font-display text-xl font-extrabold">{draft.title}</p>
          {draft.highlight && <p className="text-xs text-mute">Highlighted words: {draft.highlight}</p>}
          <p className="mt-2 text-ink-2">{draft.text}</p>
          <ul className="mt-2 list-disc pl-5">{draft.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="mt-2"><span className="rounded-lg bg-tang-400 px-2 py-1 font-bold">{draft.ctaLabel} →</span></p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              className="btn"
              disabled={pending}
              onClick={() =>
                start(async () => {
                  await onUse(draft);
                  setDraft(null);
                })
              }
            >
              {useLabel}
            </button>
            <button type="button" className="btn-soft" onClick={() => setDraft(null)}>No thanks</button>
          </div>
          <p className="mt-2 text-xs text-mute">{useNote ?? <>“Use this” fills the boxes below and the preview. Press <b>Save this section</b> to put it on the website.</>}</p>
        </div>
      )}
    </div>
  );
}
