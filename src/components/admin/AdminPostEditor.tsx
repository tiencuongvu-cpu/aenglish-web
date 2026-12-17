"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import AiWriter from "@/components/ai/AiWriter";
import { savePostAdmin } from "@/app/admin/actions";
import { parseLesson } from "@/lib/lesson";
import PublishChoice from "./PublishChoice";
import { stateLabel, useFormAction } from "@/lib/use-action";
import TipTagPicker, { pickFromTags, type TipPick } from "@/components/tips/TipTagPicker";

// The preview loads the first time the Preview tab is opened, so the editor itself opens faster.
const LessonBody = dynamic(() => import("@/components/LessonBody"), { loading: () => <p className="text-mute">Loading the preview…</p> });

export type EditablePost = {
  id: string;
  kind: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  level: string | null;
  published: boolean;
  published_at: string | null;
  tags?: string[] | null;
};

const SNIPPETS: [string, string, string][] = [
  ["Heading", "## Heading", "A section title"],
  ["Paragraph", "Write your paragraph here.\n", "Normal text"],
  ["Word cards", "word :: meaning :: example sentence\nanother word :: meaning :: example sentence", "Vocabulary flashcards with audio: word :: meaning :: example"],
  ["Quiz question", "? Your question here?\n( ) a wrong answer\n(x) the right answer\n( ) another wrong answer\n", "Self-marking question; (x) marks the right answer"],
  ["True / False / Not Given", "? Statement about the text.\n( ) TRUE\n( ) FALSE\n(x) NOT GIVEN\n", "IELTS reading: mark the right answer with (x)"],
  ["Gap fill", "_ A sentence with a [[missing word|other accepted answer]] in it.\n", "IELTS sentence / summary completion: answers in [[ ]], several answers with |"],
  ["Table", "| Country | 2020 | 2025 |\n| Viet Nam | 10 | 20 |\n", "Table for IELTS Writing Task 1; first row = headings"],
  ["Tip box", "> A useful tip for students.\n", "Coloured tip box"],
  ["Bullet list", "- first point\n- second point\n", "A list"],
];

const KIND_HELP: Record<string, string> = {
  news: "A News Lesson from a news story or IELTS topic: story, key words, quiz and speaking questions. It also becomes a topic in Pig Talk.",
  blog: "A short study tip or article for students.",
  shoutout: "A Hall of Fame note celebrating a student. Only with their (and their parents') permission.",
};

/** Write or change any post, with buttons that insert lesson parts and a live preview. */
export default function AdminPostEditor({ post }: { post: EditablePost }) {
  const [state, action, pending, done] = useFormAction(savePostAdmin.bind(null, post.id), undefined);
  const [body, setBody] = useState(post.body);
  const [title, setTitle] = useState(post.title);
  const [excerpt, setExcerpt] = useState(post.excerpt);
  const [level, setLevel] = useState(post.level ?? "");
  const [kind, setKind] = useState(post.kind);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [tip, setTip] = useState<TipPick>(() => pickFromTags(post.tags));
  const area = useRef<HTMLTextAreaElement>(null);
  const touched = useRef(false);

  function insert(snippet: string) {
    const el = area.current;
    const start = touched.current && el ? el.selectionStart : body.length;
    const end = touched.current && el ? el.selectionEnd : body.length;
    const before = body.slice(0, start);
    const pad = before && !before.endsWith("\n\n") ? (before.endsWith("\n") ? "\n" : "\n\n") : "";
    const after = body.slice(end).replace(/^\n+/, "");
    const next = `${before}${pad}${snippet}\n${after ? `\n${after}` : ""}`;
    touched.current = true;
    setBody(next);
    setTab("write");
    requestAnimationFrame(() => {
      el?.focus();
      const pos = (before + pad).length;
      el?.setSelectionRange(pos, pos + snippet.length - 1);
    });
  }

  return (
    <form onSubmit={action} className="space-y-6">
      <section className="card grid gap-4 sm:grid-cols-6">
        <div className="sm:col-span-4">
          <label className="label" htmlFor="title">Title</label>
          <input className="input text-lg font-semibold" id="title" name="title" required value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="kind">Type</label>
          <select className="input" id="kind" name="kind" value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="news">News Lesson</option>
            <option value="blog">Study tip</option>
            <option value="shoutout">Hall of Fame note</option>
          </select>
        </div>
        <p className="-mt-2 text-sm text-mute sm:col-span-6">{KIND_HELP[kind]}</p>
        <div className="sm:col-span-4">
          <label className="label" htmlFor="excerpt">Short summary (shown on cards)</label>
          <input className="input" id="excerpt" name="excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="level">Level</label>
          <input className="input" id="level" name="level" list="levels" value={level} onChange={(e) => setLevel(e.target.value)} placeholder="e.g. B1–B2" />
          <datalist id="levels">
            {["A1", "A1–A2", "A2", "A2–B1", "B1", "B1–B2", "B2", "B2–C1", "C1", "C1–C2", "C2"].map((l) => (
              <option key={l} value={l} />
            ))}
          </datalist>
        </div>
        {kind === "blog" && (
          <div className="sm:col-span-6">
            <TipTagPicker value={tip} onChange={setTip} />
          </div>
        )}
        <div className="sm:col-span-6">
          <label className="label" htmlFor="slug">Web address</label>
          <div className="flex items-center gap-1 text-sm text-mute">
            <span className="shrink-0">aenglish.online/library/</span>
            <input className="input" id="slug" name="slug" defaultValue={post.slug} placeholder="made from the title if empty" />
          </div>
        </div>
      </section>

      <AiWriter
        kind={kind === "blog" || kind === "shoutout" ? kind : "news"}
        level={level}
        generatorHref="/admin/posts/generate"
        tip={kind === "blog" ? { skill: tip.skill, type: tip.type, course: tip.courses[0] } : undefined}
        get={() => {
          const el = area.current;
          const sel: [number, number] | undefined = el && tab === "write" && touched.current && el.selectionEnd > el.selectionStart ? [el.selectionStart, el.selectionEnd] : undefined;
          return { title, excerpt, body, selection: sel };
        }}
        onUse={(p) => {
          if (p.title !== undefined) setTitle(p.title);
          if (p.excerpt !== undefined) setExcerpt(p.excerpt);
          if (p.body !== undefined) setBody(p.body);
          setTab("preview");
        }}
      />

      <section className="card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full border border-line p-0.5 text-sm font-bold">
            {(["write", "preview"] as const).map((t) => (
              <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 ${tab === t ? "bg-ink text-paper" : ""}`} aria-pressed={tab === t}>
                {t === "write" ? "Write" : "Preview"}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="self-center text-xs font-bold text-mute">Insert:</span>
            {SNIPPETS.map(([label, snip, help]) => (
              <button key={label} type="button" title={help} onClick={() => insert(snip)} className="rounded-full border border-ink/30 bg-paper px-3 py-1 text-xs font-bold hover:bg-lime-300">
                + {label}
              </button>
            ))}
          </div>
        </div>
        <textarea
          ref={area}
          name="body"
          className={`input h-[480px] font-mono text-sm leading-6 ${tab === "write" ? "" : "hidden"}`}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onFocus={() => {
            touched.current = true;
          }}
          aria-label="Post text"
        />
        {tab === "preview" && (
          <div className="max-h-[560px] overflow-y-auto rounded-2xl border-2 border-dashed border-line bg-paper p-6">
            {body.trim() ? <LessonBody blocks={parseLesson(body)} /> : <p className="text-mute">Nothing written yet.</p>}
          </div>
        )}
        <p className="text-xs text-mute">
          Leave an empty line between parts. Use the Insert buttons if you forget the format. <b>**bold**</b> and <i>*italic*</i> work anywhere.
        </p>
      </section>

      <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)]">
        <PublishChoice published={post.published} publishedAt={post.published_at} />
        <button className="btn btn-accent" disabled={pending}>{stateLabel(pending, done, "Save", "Saving…", "Saved")}</button>
        {state?.ok && <span className="text-sm font-semibold text-lime-700">{state.ok}</span>}
        {state?.error && <span className="text-sm font-semibold text-rose-500">{state.error}</span>}
      </div>
    </form>
  );
}
