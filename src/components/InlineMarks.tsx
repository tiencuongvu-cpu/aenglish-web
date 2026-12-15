"use client";

import { useEffect, useRef, useState } from "react";
import { saveInlineMarks } from "@/app/teacher/inline-mark-actions";
import { stateLabel, useBusy } from "@/lib/use-action";

export type InlineMark = { start: number; end: number; kind: string; note: string; quote?: string };

const KIND: Record<string, [string, string]> = {
  grammar: ["Grammar", "bg-rose-100 decoration-rose-500"],
  vocab: ["Vocabulary", "bg-sky-100 decoration-sky-700"],
  idea: ["Ideas and linking", "bg-lilac-100 decoration-lilac-300"],
  good: ["Well done", "bg-lime-100 decoration-lime-500"],
  other: ["Note", "bg-butter-100 decoration-tang-600"],
};

/** The student's essay with the teacher's highlights. Teachers select words, pick a kind, write a note, then save. */
export default function InlineMarks({ id, essay, initial, canEdit, at }: { id: string; essay: string; initial: InlineMark[]; canEdit: boolean; at?: string | null }) {
  const [marks, setMarks] = useState<InlineMark[]>(() => [...initial].sort((a, b) => a.start - b.start));
  const [sel, setSel] = useState<{ start: number; end: number } | null>(null);
  const [draft, setDraft] = useState({ kind: "grammar", note: "" });
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const [dirty, setDirty] = useState(false);
  const [pending, start, done] = useBusy();
  const box = useRef<HTMLDivElement>(null);

  // Remember the last text selected inside the essay (works with a mouse and on phones).
  useEffect(() => {
    if (!canEdit) return;
    const onSel = () => {
      const s = document.getSelection();
      const el = box.current;
      if (!s || !s.rangeCount || !el) return;
      const r = s.getRangeAt(0);
      if (r.collapsed || !el.contains(r.startContainer) || !el.contains(r.endContainer)) return;
      const pre = document.createRange();
      pre.selectNodeContents(el);
      pre.setEnd(r.startContainer, r.startOffset);
      let a = pre.toString().length;
      let b = a + r.toString().length;
      while (a < b && /\s/.test(essay[a])) a++;
      while (b > a && /\s/.test(essay[b - 1])) b--;
      if (b > a) setSel({ start: a, end: b });
    };
    document.addEventListener("selectionchange", onSel);
    return () => document.removeEventListener("selectionchange", onSel);
  }, [canEdit, essay]);

  if (!canEdit && !marks.length) return null;
  const overlaps = sel ? marks.some((m) => sel.start < m.end && m.start < sel.end) : false;

  const pieces: React.ReactNode[] = [];
  let pos = 0;
  marks.forEach((m, i) => {
    if (m.start > pos) pieces.push(essay.slice(pos, m.start));
    const [label, tone] = KIND[m.kind] ?? KIND.other;
    pieces.push(
      <mark key={i} id={`mark-${i + 1}`} title={`${label}${m.note ? `: ${m.note}` : ""}`} data-n={i + 1} className={`rounded px-0.5 text-ink underline decoration-2 underline-offset-4 after:ml-0.5 after:align-super after:text-[0.65em] after:font-bold after:content-[attr(data-n)] ${tone}`}>
        {essay.slice(m.start, m.end)}
      </mark>,
    );
    pos = m.end;
  });
  pieces.push(essay.slice(pos));

  const add = () => {
    if (!sel || overlaps) return;
    setMarks([...marks, { ...sel, kind: draft.kind, note: draft.note.trim() }].sort((a, b) => a.start - b.start));
    setDraft({ ...draft, note: "" });
    setSel(null);
    setDirty(true);
    setMsg({});
    document.getSelection()?.removeAllRanges();
  };

  return (
    <section className="card space-y-4" id="teacher-marks" data-inline-marks>
      <div>
        <h2 className="h2 text-2xl">{canEdit ? "Mark the essay" : "Your teacher's marks on your essay"}</h2>
        <p className="mt-1 text-sm text-mute">
          {canEdit ? "Select words in the essay, choose what kind of point it is, write a short note, then add it. Save when you have finished." : `Each highlight has a number. Read the note with the same number below.${at ? ` Marked ${new Date(at).toLocaleDateString("en-GB")}.` : ""}`}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 text-xs">
        {Object.entries(KIND).map(([k, [label, tone]]) => <span key={k} className={`rounded px-2 py-0.5 font-bold ${tone}`}>{label}</span>)}
      </div>
      <div ref={box} className="rounded-2xl border border-line bg-white p-4 leading-8 whitespace-pre-wrap" data-essay>
        {pieces}
      </div>

      {canEdit && (
        <div className="grid gap-3 rounded-2xl bg-paper-2 p-4 sm:grid-cols-[auto_1fr_auto] sm:items-end">
          <p className="text-sm sm:col-span-3">
            {sel ? (overlaps ? <span className="font-semibold text-rose-500">This overlaps a mark you already made. Select other words.</span> : <>Selected: <q className="font-semibold">{essay.slice(sel.start, sel.end).slice(0, 120)}</q></>) : <span className="text-mute">Select some words in the essay above.</span>}
          </p>
          <label><span className="label">Kind</span>
            <select className="input" value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value })}>
              {Object.entries(KIND).map(([k, [label]]) => <option key={k} value={k}>{label}</option>)}
            </select>
          </label>
          <label><span className="label">Note</span><input className="input" maxLength={500} value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())} placeholder="e.g. “has increased”, not “has increase”" /></label>
          <button type="button" className="btn" disabled={!sel || overlaps} onClick={add}>Add mark</button>
        </div>
      )}

      {marks.length > 0 && (
        <ol className="space-y-2">
          {marks.map((m, i) => {
            const [label, tone] = KIND[m.kind] ?? KIND.other;
            return (
              <li key={`${m.start}-${m.end}`} className="flex flex-wrap items-start gap-2 text-sm">
                <a href={`#mark-${i + 1}`} className="min-w-6 font-bold text-brand-600">{i + 1}.</a>
                <span className={`rounded px-2 py-0.5 text-xs font-bold ${tone}`}>{label}</span>
                <span className="min-w-0 flex-1">
                  <q className="text-ink-2">{essay.slice(m.start, m.end).slice(0, 120)}</q>
                  {m.note && <span className="block font-semibold">{m.note}</span>}
                </span>
                {canEdit && <button type="button" className="text-xs font-bold text-rose-500 hover:underline" onClick={() => (setMarks(marks.filter((_, j) => j !== i)), setDirty(true))}>Remove</button>}
              </li>
            );
          })}
        </ol>
      )}

      {canEdit && (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="btn btn-accent"
            disabled={pending || !dirty}
            onClick={() =>
              start(async () => {
                const r = await saveInlineMarks(id, marks.map(({ start: s, end, kind, note }) => ({ start: s, end, kind, note })));
                setMsg(r);
                if (r.ok) setDirty(false);
                return r;
              })
            }
          >
            {stateLabel(pending, done, "Save marks", "Saving…", "Saved")}
          </button>
          {dirty && !pending && <span className="text-sm text-mute">Not saved yet.</span>}
          {msg.ok && <span className="text-sm font-semibold text-lime-700">{msg.ok}</span>}
          {msg.error && <span className="text-sm font-semibold text-rose-500">{msg.error}</span>}
        </div>
      )}
    </section>
  );
}
