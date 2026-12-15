"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { draftReminder, markReminded } from "@/app/fees/actions";
import { stateLabel, useBusy } from "@/lib/use-action";

/**
 * Draft a fee reminder with AI for one student. Staff read and edit it, then send it themselves
 * (copy into Zalo or open their own email). Nothing is sent from the site.
 */
export default function ReminderBox({ studentId, studentName, email, classId, onClose }: { studentId: string; studentName: string; email?: string | null; classId: string | null; onClose?: () => void }) {
  const router = useRouter();
  const [pending, start, done] = useBusy();
  const [lang, setLang] = useState<"en" | "vi">("vi");
  const [text, setText] = useState("");
  const [ids, setIds] = useState<string[]>([]);
  const [note, setNote] = useState<{ ok?: string; error?: string }>({});
  const [copied, setCopied] = useState(false);

  const draft = (l = lang) =>
    start(async () => {
      setNote({});
      const r = await draftReminder(studentId, classId, l);
      if (r.error) {
        setNote({ error: r.error });
        return r;
      }
      setText(r.text ?? "");
      setIds(r.feeIds ?? []);
      setNote({ ok: r.byAi ? "Written by AI. Please read it and change anything before you send it." : "The AI is busy, so this is our standard polite message. You can edit it." });
    });

  const subject = lang === "vi" ? "Nhắc học phí Aenglish" : "Aenglish fee reminder";

  return (
    <div className="mt-3 space-y-3 rounded-2xl border-2 border-ink bg-white p-4" data-reminder-box>
      <div className="flex flex-wrap items-center gap-2">
        <p className="mr-auto font-bold">Fee reminder for {studentName}</p>
        <div className="flex gap-1" role="group" aria-label="Language">
          {(["vi", "en"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => { setLang(l); if (text) draft(l); }} className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${lang === l ? "bg-ink text-paper" : "bg-paper"}`}>
              {l === "vi" ? "Vietnamese" : "English"}
            </button>
          ))}
        </div>
        {onClose && <button type="button" className="text-sm font-bold text-mute hover:underline" onClick={onClose}>Close</button>}
      </div>
      {!text ? (
        <button type="button" className="btn btn-accent" disabled={pending} onClick={() => draft()}>{stateLabel(pending, done, "✨ Draft a reminder with AI", "Writing…", "Written")}</button>
      ) : (
        <>
          <textarea className="input min-h-48 font-sans text-sm" value={text} onChange={(e) => setText(e.target.value)} aria-label="Reminder message" />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn"
              onClick={async () => {
                await navigator.clipboard.writeText(text);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? "Copied ✓" : "Copy message"}
            </button>
            {email && <a className="btn btn-white" href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`}>Open in my email</a>}
            <button type="button" className="btn-ghost text-sm" disabled={pending} onClick={() => draft()}>Write again</button>
            <button
              type="button"
              className="btn btn-lime ml-auto"
              disabled={pending || !ids.length}
              onClick={() =>
                start(async () => {
                  const r = await markReminded(ids);
                  setNote(r);
                  if (r.ok) router.refresh();
                  return r;
                })
              }
            >
              I sent it
            </button>
          </div>
        </>
      )}
      {(note.ok || note.error) && <p className={`text-sm font-semibold ${note.error ? "text-rose-500" : "text-mute"}`} role="status">{note.ok ?? note.error}</p>}
      <p className="text-xs text-mute">You send the message yourself. The site only keeps the date you mark as sent.</p>
    </div>
  );
}
