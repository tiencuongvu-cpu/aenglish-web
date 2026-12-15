"use client";

import { useMemo, useState } from "react";
import { generateStoryEmail, sendStoryEmail, sendStoryTest } from "@/app/admin/email-actions";
import { SITE_URL, storyEmailHtml } from "@/lib/story-email-format";
import { stateLabel, useBusy } from "@/lib/use-action";

export type LessonOption = { slug: string; title: string; level: string | null; date: string };

/**
 * The weekly story email: pick a lesson → "✨ Draft with AI" → edit subject and text with a live
 * preview → "Send test to me" → "Send to N students" (asks first, showing the number).
 * Nothing is ever sent by itself.
 */
export default function StoryEmailComposer({
  lessons,
  count,
  mail,
  sentBefore,
  myEmail,
}: {
  lessons: LessonOption[];
  /** How many students will get it (opted in, active, real email). */
  count: number;
  mail: boolean;
  /** slug -> dates it was sent before */
  sentBefore: Record<string, string[]>;
  myEmail: string;
}) {
  const [slug, setSlug] = useState(lessons[0]?.slug ?? "");
  const [draftFor, setDraftFor] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [note, setNote] = useState("");
  const [result, setResult] = useState<{ ok?: string; error?: string } | null>(null);
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const [generating, startGen, generatingDone] = useBusy();
  const [sending, startSend, sendingDone] = useBusy();
  const lesson = lessons.find((l) => l.slug === slug);
  const before = sentBefore[slug] ?? [];
  const html = useMemo(() => storyEmailHtml(subject.replace(/\{name\}/gi, "Minh Anh") || "(no subject yet)", body || "(The email text will show here.)", "Minh Anh", `${SITE_URL}/library/${slug}`), [subject, body, slug]);

  function generate() {
    if (body.trim() && !confirm("Replace the subject and text you have with a new draft?")) return;
    setResult(null);
    startGen(async () => {
      const r = await generateStoryEmail(slug);
      if (r.error) {
        setNote(r.error);
        return;
      }
      setSubject(r.subject ?? "");
      setBody(r.body ?? "");
      setDraftFor(slug);
      setNote(r.ai ? "Written by AI from the lesson. Read it, change anything you like, then send a test to yourself." : "Ready-made draft (the AI is busy, not set up or today's AI limit is used up). Edit it as you like.");
      setTab("edit");
    });
  }

  const ready = !!slug && subject.trim().length >= 3 && body.trim().length >= 30;

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <label className="block">
          <span className="label">Lesson</span>
          <select className="input" value={slug} onChange={(e) => setSlug(e.target.value)}>
            {lessons.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.date} · {l.title}
                {l.level ? ` (${l.level})` : ""}
                {sentBefore[l.slug]?.length ? " ✓ sent" : ""}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="btn btn-accent" disabled={!slug || generating} onClick={generate}>
          {stateLabel(generating, generatingDone, "✨ Draft with AI", "Writing…", "Written")}
        </button>
      </div>
      {before.length > 0 && (
        <p className="rounded-xl border-2 border-ink bg-butter-300 p-3 text-sm font-semibold">
          This lesson was already emailed on {before.join(", ")}. Students would get it again.
        </p>
      )}
      {draftFor && draftFor !== slug && body.trim() && (
        <p className="rounded-xl bg-rose-100 p-3 text-sm font-semibold">The text below was written for another lesson. Press “Draft with AI” again, or change the text by hand.</p>
      )}
      {note && <p className="rounded-xl bg-lilac-100 p-3 text-sm">{note}</p>}

      <div className="inline-flex rounded-full border border-line p-0.5 text-sm font-bold lg:hidden">
        {(["edit", "preview"] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 ${tab === t ? "bg-ink text-paper" : ""}`} aria-pressed={tab === t}>
            {t === "edit" ? "Write" : "Preview"}
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2 [&>*]:min-w-0">
        <div className={`space-y-3 ${tab === "edit" ? "" : "hidden lg:block"}`}>
          <label className="block">
            <span className="label">Subject</span>
            <input className="input" value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={200} placeholder="e.g. Why does a bee need a lawyer?" />
          </label>
          <label className="block">
            <span className="label">Email text</span>
            <textarea className="input h-96 font-mono text-sm leading-6" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Press “Draft with AI”, or write the email here." />
          </label>
          <p className="text-xs text-mute">
            <b>{"{name}"}</b> becomes each student&apos;s first name. Lines starting with “- ” become a list; **word** is bold; web addresses become links. The line about switching the email off is added at the end automatically.
          </p>
        </div>
        <div className={tab === "preview" ? "" : "hidden lg:block"}>
          <p className="label">Preview (as “Minh Anh” sees it)</p>
          <div className="max-h-[560px] overflow-y-auto rounded-2xl border border-line bg-white p-3" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-4">
        <button
          type="button"
          className="btn-soft"
          disabled={!ready || sending || !mail}
          onClick={() => {
            setResult(null);
            startSend(async () => { const r = await sendStoryTest(slug, subject, body); setResult(r); return r; });
          }}
        >
          Send test to me{myEmail ? ` (${myEmail})` : ""}
        </button>
        <button
          type="button"
          className="btn btn-accent"
          disabled={!ready || sending || !mail || count === 0}
          onClick={() => {
            const again = before.length ? `\n\nThis lesson was already emailed on ${before.join(", ")}.` : "";
            if (!confirm(`Send “${subject}” to ${count} student${count === 1 ? "" : "s"} now? Each student gets their own email.${again}`)) return;
            setResult(null);
            startSend(async () => { const r = await sendStoryEmail(slug, subject, body, count); setResult(r); return r; });
          }}
        >
          {stateLabel(sending, sendingDone, `Send to ${count} student${count === 1 ? "" : "s"}`, "Sending…", "Sent")}
        </button>
        {lesson && <span className="text-xs text-mute">Lesson: {lesson.title}</span>}
        {!mail && <p className="basis-full text-sm font-semibold text-rose-500">Email is not set up on the server (SMTP_HOST, SMTP_USER, SMTP_PASS), so nothing can be sent. You can still write and preview the email.</p>}
        {count === 0 && mail && <p className="basis-full text-sm text-mute">No student will get it yet: students turn the weekly email on from their dashboard.</p>}
        {result?.ok && <p className="basis-full rounded-xl bg-lime-100 p-3 text-sm font-semibold">✓ {result.ok}</p>}
        {result?.error && <p className="basis-full rounded-xl bg-rose-100 p-3 text-sm font-semibold">{result.error}</p>}
      </div>
    </div>
  );
}
