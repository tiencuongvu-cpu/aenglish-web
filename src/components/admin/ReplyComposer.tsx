"use client";

import { useState } from "react";
import { aiContent } from "@/app/content-ai-actions";
import { sendMessageReply } from "@/app/admin/email-actions";
import BiText, { biState, staleSide } from "@/components/ai/BiText";
import { joinBi } from "@/lib/bilingual";
import { stateLabel, useBusy } from "@/lib/use-action";

/**
 * Answer a Contact message: "✨ Draft a reply with AI" (or write it yourself), edit it, then
 * "Send reply" emails it to the sender (only when pressed) and marks the message as done.
 * Without email set up on the server, "Copy" puts the reply on the clipboard instead.
 */
export default function ReplyComposer({ messageId, email, mail }: { messageId: string; email: string; mail: boolean }) {
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("Re: your message to Aenglish | Trả lời tin nhắn của bạn");
  const [two, setTwo] = useState(() => biState({ en: "", vi: "" }));
  // One email: English first, then Vietnamese (many messages come from parents).
  const body = joinBi(two.text);
  const stale = staleSide(two);
  const single = !two.text.en.trim() || !two.text.vi.trim();
  const [brief, setBrief] = useState("");
  const [note, setNote] = useState("");
  const [result, setResult] = useState<{ ok?: string; error?: string } | null>(null);
  const [drafting, startDraft, draftingDone] = useBusy();
  const [sending, startSend, sendingDone] = useBusy();

  function draft() {
    if (body.trim() && !confirm("Replace the reply you have written with a new draft? (Your text is used as a starting point.)")) return;
    setResult(null);
    startDraft(async () => {
      const r = await aiContent({ op: "reply", messageId, brief, current: [two.text.en, two.text.vi].filter((x) => x.trim()).join("\n\n") });
      if (!r.ok) {
        setNote(r.error);
        return;
      }
      if (r.subject) setSubject(r.subject);
      setTwo(biState({ en: r.body, vi: r.vi ?? "" }));
      setNote(r.notes.join(" "));
    });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setResult({ ok: "Copied. Paste it into your email to " + email + "." });
    } catch {
      setResult({ error: "Your browser didn't allow copying: select the text and copy it yourself." });
    }
  }

  if (!open)
    return (
      <button type="button" className="btn min-h-9 px-4" onClick={() => setOpen(true)}>
        ✨ Reply
      </button>
    );

  return (
    <div className="basis-full space-y-2 rounded-2xl border-2 border-dashed border-ink/40 bg-lilac-100/60 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <input className="input min-h-10 flex-1 py-1.5 text-sm" value={brief} onChange={(e) => setBrief(e.target.value)} placeholder="What should the reply say? (optional, e.g. “B1 class on Saturday mornings, ask for a level check”)" maxLength={500} aria-label="What the reply should say" />
        <button type="button" className="btn-soft" disabled={drafting} onClick={draft}>{stateLabel(drafting, draftingDone, "✨ Draft a reply with AI", "Writing…", "Written")}</button>
      </div>
      {note && <p className="rounded-lg bg-butter-100 p-2 text-xs">{note}</p>}
      <label className="block">
        <span className="label">Subject</span>
        <input className="input" value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={200} />
      </label>
      <div>
        <p className="label">Reply to {email}</p>
        <p className="mb-2 text-xs text-mute">Both languages go in one email. To answer in one language only, leave the other box empty.</p>
        <BiText value={two} onChange={setTwo} disabled={drafting || sending} rows={9} placeholder="Write your reply, or press “Draft a reply with AI” and edit it." />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {mail ? (
          <button
            type="button"
            className="btn btn-accent min-h-9 px-4"
            disabled={sending || body.trim().length < 10}
            onClick={() => {
              if (!confirm(`${stale ? `The ${stale === "vi" ? "Vietnamese" : "English"} part may be out of date. ` : single ? "This reply is in one language only. " : ""}Send this reply to ${email} now?`)) return;
              setResult(null);
              startSend(async () => { const r = await sendMessageReply(messageId, subject, body); setResult(r); return r; });
            }}
          >
            {stateLabel(sending, sendingDone, "Send reply", "Sending…", "Sent")}
          </button>
        ) : (
          <>
            <button type="button" className="btn min-h-9 px-4" disabled={body.trim().length < 10} onClick={copy}>Copy</button>
            <a className="btn-soft" href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>Open in my email app</a>
          </>
        )}
        <button type="button" className="text-xs font-bold text-mute underline" onClick={() => setOpen(false)}>Close</button>
      </div>
      {!mail && <p className="text-xs text-mute">Email is not set up on the server, so the website can&apos;t send it. Copy the reply and send it from your own email, then press “Mark as done”.</p>}
      {result?.ok && <p className="rounded-lg bg-lime-100 p-2 text-sm font-semibold">✓ {result.ok}</p>}
      {result?.error && <p className="rounded-lg bg-rose-100 p-2 text-sm font-semibold">{result.error}</p>}
    </div>
  );
}
