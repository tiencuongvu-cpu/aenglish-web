"use client";

import { useEffect, useRef, useState } from "react";
import { saveLessonNote } from "@/app/lesson/actions";
import NoteText from "@/components/notes/NoteText";

const TEMPLATE = `## What we did today
-

## New words and phrases
- **word**: meaning, example

## Remember
>

## Homework before next lesson
1. `;

type Tool = {
  label: string;
  title: string;
  before: string;
  after?: string;
  line?: boolean;
  sample?: string;
};
const TOOLS: Tool[] = [
  {
    label: "H",
    title: "Heading",
    before: "## ",
    line: true,
    sample: "Heading",
  },
  {
    label: "B",
    title: "Bold",
    before: "**",
    after: "**",
    sample: "bold words",
  },
  {
    label: "I",
    title: "Italic",
    before: "_",
    after: "_",
    sample: "italic words",
  },
  {
    label: "•",
    title: "Bullet list",
    before: "- ",
    line: true,
    sample: "point",
  },
  {
    label: "1.",
    title: "Numbered list",
    before: "1. ",
    line: true,
    sample: "step",
  },
  {
    label: "💡",
    title: "Tip",
    before: "> ",
    line: true,
    sample: "Remember this",
  },
  {
    label: "🔗",
    title: "Link",
    before: "[",
    after: "](https://)",
    sample: "link text",
  },
  {
    label: "▦",
    title: "Table",
    before: "| Word | Meaning |\n| --- | --- |\n| ",
    after: " |  |",
    line: true,
    sample: "word",
  },
];

/**
 * Notes for one lesson, with simple formatting buttons, a preview and autosave.
 * Teachers can share their note with the class; a student's note is private to them.
 */
export default function NotesEditor({
  sessionId,
  initial,
  teacher,
  initialShared = false,
  savedAt,
}: {
  sessionId: string;
  initial: string;
  teacher: boolean;
  initialShared?: boolean;
  savedAt?: string | null;
}) {
  const [text, setText] = useState(initial);
  const [shared, setShared] = useState(initialShared);
  const [tab, setTab] = useState<"write" | "preview">(
    initial.trim() ? "preview" : "write",
  );
  const [status, setStatus] = useState<string>(savedAt ? "Saved" : "");
  const [error, setError] = useState<string | null>(null);
  const last = useRef(initial);
  const area = useRef<HTMLTextAreaElement>(null);

  async function save(body: string, share?: boolean) {
    setStatus("Saving…");
    const r = await saveLessonNote(
      sessionId,
      body,
      teacher ? share : undefined,
    );
    if (r.error) {
      setError(r.error);
      setStatus("");
      return false;
    }
    setError(null);
    last.current = body;
    setStatus(
      `Saved ${new Date(r.at ?? Date.now()).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`,
    );
    return true;
  }

  // Autosave 1.5 seconds after the last change.
  useEffect(() => {
    if (text === last.current) return;
    setStatus("Not saved yet");
    const t = setTimeout(() => void save(text, shared), 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  function apply(tool: Tool) {
    const el = area.current;
    if (!el) return;
    const { selectionStart: a, selectionEnd: b } = el;
    const chosen = text.slice(a, b) || tool.sample || "";
    const needsBreak = tool.line && a > 0 && text[a - 1] !== "\n";
    const insert = `${needsBreak ? "\n" : ""}${tool.before}${chosen}${tool.after ?? ""}`;
    const next = text.slice(0, a) + insert + text.slice(b);
    setText(next);
    requestAnimationFrame(() => {
      el.focus();
      const start = a + (needsBreak ? 1 : 0) + tool.before.length;
      el.setSelectionRange(start, start + chosen.length);
    });
  }

  return (
    <div className="space-y-3" data-notes-editor>
      <div className="flex flex-wrap items-center gap-2">
        <div
          className="flex rounded-full border-2 border-line bg-white p-0.5 text-sm font-bold"
          role="tablist"
        >
          {(["write", "preview"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`rounded-full px-3 py-1 ${tab === t ? "bg-ink text-paper" : "text-mute"}`}
            >
              {t === "write" ? "Write" : "Preview"}
            </button>
          ))}
        </div>
        {tab === "write" && (
          <div className="flex flex-wrap gap-1" aria-label="Formatting">
            {TOOLS.map((t) => (
              <button
                key={t.title}
                type="button"
                title={t.title}
                aria-label={t.title}
                onClick={() => apply(t)}
                className="min-w-9 rounded-lg border border-line bg-white px-2 py-1 text-sm font-bold hover:bg-lilac-100"
              >
                {t.label}
              </button>
            ))}
            {teacher && !text.trim() && (
              <button
                type="button"
                onClick={() => setText(TEMPLATE)}
                className="rounded-lg border border-line bg-butter-100 px-2 py-1 text-sm font-bold"
              >
                Use the lesson template
              </button>
            )}
          </div>
        )}
        <span
          className="ml-auto text-xs font-semibold text-mute"
          aria-live="polite"
        >
          {status}
        </span>
      </div>

      {tab === "write" ? (
        <textarea
          ref={area}
          value={text}
          maxLength={20000}
          onChange={(e) => setText(e.target.value)}
          onBlur={() => text !== last.current && void save(text, shared)}
          className="input min-h-72 font-mono text-sm leading-6"
          placeholder={
            teacher
              ? "What you covered, new words, tips, homework… Use the buttons above for headings, lists, tables and links."
              : "Your own notes for this lesson. Only you can see them."
          }
          aria-label={teacher ? "Lesson notes for the class" : "My notes"}
        />
      ) : (
        <div className="min-h-32 rounded-2xl border-2 border-line bg-white p-4">
          {text.trim() ? (
            <NoteText text={text} />
          ) : (
            <p className="text-mute">
              Nothing written yet. Press Write to start.
            </p>
          )}
        </div>
      )}

      {teacher && (
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            checked={shared}
            onChange={(e) => {
              setShared(e.target.checked);
              void save(text, e.target.checked);
            }}
          />
          Share these notes with the class{" "}
          {shared
            ? "(students can read them now)"
            : "(only teachers see them until you tick this)"}
        </label>
      )}
      {error && (
        <p className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">
          {error}
        </p>
      )}
    </div>
  );
}
