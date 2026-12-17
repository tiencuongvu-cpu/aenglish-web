"use client";

import { useEffect, useRef, useState } from "react";
import { savePost } from "@/app/teacher/post-actions";
import AiWriter from "@/components/ai/AiWriter";
import TipTagPicker, { type TipPick } from "@/components/tips/TipTagPicker";
import { stateLabel, useFormAction } from "@/lib/use-action";

const NO_TIP: TipPick = { skill: "", type: "", courses: [] };

export default function PostEditor({ isAdmin, startKind }: { isAdmin: boolean; startKind?: string }) {
  const [state, action, pending, done] = useFormAction(savePost, undefined);
  const [kind, setKind] = useState(startKind === "blog" || startKind === "news" ? startKind : "shoutout");
  const [tip, setTip] = useState<TipPick>(NO_TIP);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [level, setLevel] = useState("");
  const [body, setBody] = useState("");
  const area = useRef<HTMLTextAreaElement>(null);

  // After a successful save the form starts again empty, ready for the next post.
  useEffect(() => {
    if (!state?.ok) return;
    setTitle("");
    setExcerpt("");
    setLevel("");
    setBody("");
    setTip(NO_TIP);
  }, [state]);

  return (
    <form onSubmit={action} className="grid gap-4 sm:grid-cols-4">
      <div className="sm:col-span-3">
        <label className="label" htmlFor="title">Title</label>
        <input className="input" id="title" name="title" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Congratulations Lan: Writing up from 5.5 to 6.5" />
      </div>
      <div>
        <label className="label" htmlFor="kind">Type</label>
        <select className="input" id="kind" name="kind" value={kind} onChange={(e) => setKind(e.target.value)}>
          <option value="shoutout">Hall of Fame shout-out</option>
          <option value="news">News Lesson</option>
          <option value="blog">Study tip</option>
        </select>
      </div>
      <div className="sm:col-span-3">
        <label className="label" htmlFor="excerpt">Summary (shown on cards)</label>
        <input className="input" id="excerpt" name="excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
      </div>
      <div>
        <label className="label" htmlFor="level">Level (lessons and tips)</label>
        <input className="input" id="level" name="level" value={level} onChange={(e) => setLevel(e.target.value)} placeholder="e.g. B1–B2" />
      </div>
      {kind === "blog" && (
        <div className="sm:col-span-4">
          <TipTagPicker value={tip} onChange={setTip} />
        </div>
      )}
      <div className="sm:col-span-4">
        <AiWriter
          tip={kind === "blog" ? { skill: tip.skill, type: tip.type, course: tip.courses[0] } : undefined}
          kind={kind === "blog" || kind === "shoutout" ? kind : "news"}
          level={level}
          generatorHref={isAdmin ? "/admin/posts/generate" : undefined}
          get={() => {
            const el = area.current;
            const sel: [number, number] | undefined = el && el.selectionEnd > el.selectionStart ? [el.selectionStart, el.selectionEnd] : undefined;
            return { title, excerpt, body, selection: sel };
          }}
          onUse={(p) => {
            if (p.title !== undefined) setTitle(p.title);
            if (p.excerpt !== undefined) setExcerpt(p.excerpt);
            if (p.body !== undefined) setBody(p.body);
          }}
        />
      </div>
      <div className="sm:col-span-4">
        <label className="label" htmlFor="body">Text</label>
        <textarea ref={area} className="input h-72 font-mono text-sm leading-6" id="body" name="body" value={body} onChange={(e) => setBody(e.target.value)} />
        <details className="mt-2 rounded-xl bg-paper p-3 text-sm">
          <summary className="cursor-pointer font-bold">How to add headings, vocabulary cards and quizzes</summary>
          <pre className="mt-3 overflow-x-auto text-xs leading-6 whitespace-pre-wrap">{`Leave an empty line between paragraphs.

## Key vocabulary
announce :: to tell the public officially :: Google.org announced the funding.
region :: a large area of a country :: two northern regions

## Check your understanding
? Who created Experience AI?
( ) Google.org on its own
(x) the Raspberry Pi Foundation and Google DeepMind

- a bullet point
> A tip box. Use **bold** and *italic* anywhere.`}</pre>
        </details>
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-4">
        {isAdmin && (
          <label className="flex items-center gap-2 text-sm font-bold">
            <input type="checkbox" name="publish" className="h-4 w-4 accent-brand-600" /> Publish on the website now
          </label>
        )}
        <button className="btn" disabled={pending}>{stateLabel(pending, done, "Save post", "Saving…", "Saved")}</button>
        {state?.ok && <span className="text-sm font-semibold text-lime-700">{state.ok}</span>}
        {state?.error && <span className="text-sm font-semibold text-rose-500">{state.error}</span>}
      </div>
      <p className="text-xs text-mute sm:col-span-4">
        Only celebrate students who (and whose parents, if they are under 18) have agreed. Don&apos;t publish full names or photos without permission. All posts are written in English.
      </p>
    </form>
  );
}
