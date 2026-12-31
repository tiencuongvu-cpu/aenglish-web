"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { draftReminder, markReminded } from "@/app/fees/actions";
import BiText, { biState } from "@/components/ai/BiText";
import { joinBi, splitBi } from "@/lib/bilingual";
import { stateLabel, useBusy } from "@/lib/use-action";

/**
 * Draft a fee reminder with AI for one student. Staff read and edit it, then send it themselves
 * (copy into Zalo or open their own email). Nothing is sent from the site.
 */
export default function ReminderBox({ studentId, studentName, email, classId, onClose }: { studentId: string; studentName: string; email?: string | null; classId: string | null; onClose?: () => void }) {
  const router = useRouter();
  const [pending, start, done] = useBusy();
  const [lang, setLang] = useState<"both" | "en" | "vi">("both");
  const [one, setOne] = useState("");
  const [two, setTwo] = useState(() => biState({ en: "", vi: "" }));
  const text = lang === "both" ? joinBi(two.text) : one;
  const [drafted, setDrafted] = useState(false);
  const [ids, setIds] = useState<string[]>([]);
  const [note, setNote] = useState<{ ok?: string; error?: string }>({});
  const [copied, setCopied] = useState(false);

  const draft = (l = lang, before = lang) =>
    start(async () => {
      setNote({});
      const r = await draftReminder(studentId, classId, l);
      if (r.error) {
        setLang(before);
        setNote({ error: r.error });
        return r;
      }
      if (l === "both") setTwo(biState(splitBi(r.text)));
      else setOne(r.text ?? "");
      setDrafted(true);
      setIds(r.feeIds ?? []);
      setNote({ ok: r.byAi ? "Written by AI. Please read it and change anything before you send it." : "The AI is busy, so this is our standard polite message. You can edit it." });
    });

  const subject = lang === "vi" ? "Nhắc học phí Aenglish" : lang === "en" ? "Aenglish fee reminder" : "Aenglish fee reminder | Nhắc học phí Aenglish";

  return (
    <div className="mt-3 space-y-3 rounded-2xl border-2 border-ink bg-white p-4" data-reminder-box>
      <div className="flex flex-wrap items-center gap-2">
        <p className="mr-auto font-bold">Fee reminder for {studentName}</p>
        <div className="flex gap-1" role="group" aria-label="Language">
          {(["both", "vi", "en"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} disabled={pending} onClick={() => { if (l === lang) return; setLang(l); if (drafted) draft(l, lang); }} className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${lang === l ? "bg-ink text-paper" : "bg-paper"}`}>
              {l === "both" ? "English + Vietnamese" : l === "vi" ? "Vietnamese" : "English"}
            </button>
          ))}
        </div>
        {onClose && <button type="button" className="text-sm font-bold text-mute hover:underline" onClick={onClose}>Close</button>}
      </div>
      {!drafted ? (
        <button type="button" className="btn btn-accent" disabled={pending} onClick={() => draft()}>{stateLabel(pending, done, "✨ Draft a reminder with AI", "Writing…", "Written")}</button>
      ) : (
        <>
          {lang === "both" ? (
            <BiText value={two} onChange={setTwo} disabled={pending} rows={10} />
          ) : (
            <textarea className="input min-h-48 font-sans text-sm" value={one} onChange={(e) => setOne(e.target.value)} aria-label="Reminder message" />
          )}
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
