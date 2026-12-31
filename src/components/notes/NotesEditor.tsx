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

const TEMPLATE_VI = `## Hôm nay học gì
-

## Quy tắc cần nhớ
>

## Câu lớp hay sai
-

## Việc trước buổi sau
1. `;
const TOOLS_VI: Record<string, string> = { Heading: "Tiêu đề", Bold: "Đậm", Italic: "Nghiêng", "Bullet list": "Danh sách", "Numbered list": "Danh sách số", Tip: "Ghi nhớ", Link: "Đường dẫn", Table: "Bảng" };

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
  vi = false,
}: {
  sessionId: string;
  initial: string;
  teacher: boolean;
  initialShared?: boolean;
  savedAt?: string | null;
  /** ADSAT pages are in Vietnamese. */
  vi?: boolean;
}) {
  const L = (en: string, v: string) => (vi ? v : en);
  const [text, setText] = useState(initial);
  const [shared, setShared] = useState(initialShared);
  const [tab, setTab] = useState<"write" | "preview">(
    initial.trim() ? "preview" : "write",
  );
  const [status, setStatus] = useState<string>(savedAt ? L("Saved", "Đã lưu") : "");
  const [error, setError] = useState<string | null>(null);
  const last = useRef(initial);
  // The autosave timer started before the tick must not save the old choice over it.
  const share = useRef(initialShared);
  const area = useRef<HTMLTextAreaElement>(null);

  async function save(body: string) {
    setStatus(L("Saving…", "Đang lưu…"));
    const r = await saveLessonNote(
      sessionId,
      body,
      teacher ? share.current : undefined,
    );
    if (r.error) {
      setError(L(r.error, "Chưa lưu được. Hãy kiểm tra mạng rồi thử lại."));
      setStatus("");
      return false;
    }
    setError(null);
    last.current = body;
    setStatus(
      `${L("Saved", "Đã lưu")} ${new Date(r.at ?? Date.now()).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`,
    );
    return true;
  }

  // Autosave 1.5 seconds after the last change.
  useEffect(() => {
    if (text === last.current) return;
    setStatus(L("Not saved yet", "Chưa lưu"));
    const t = setTimeout(() => void save(text), 1500);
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
              {t === "write" ? L("Write", "Viết") : L("Preview", "Xem trước")}
            </button>
          ))}
        </div>
        {tab === "write" && (
          <div className="flex flex-wrap gap-1" aria-label={L("Formatting", "Định dạng")}>
            {TOOLS.map((t) => (
              <button
                key={t.title}
                type="button"
                title={L(t.title, TOOLS_VI[t.title] ?? t.title)}
                aria-label={L(t.title, TOOLS_VI[t.title] ?? t.title)}
                onClick={() => apply(t)}
                className="min-w-9 rounded-lg border border-line bg-white px-2 py-1 text-sm font-bold hover:bg-lilac-100"
              >
                {t.label}
              </button>
            ))}
            {teacher && !text.trim() && (
              <button
                type="button"
                onClick={() => setText(L(TEMPLATE, TEMPLATE_VI))}
                className="rounded-lg border border-line bg-butter-100 px-2 py-1 text-sm font-bold"
              >
                {L("Use the lesson template", "Dùng mẫu bài giảng")}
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
          onBlur={() => text !== last.current && void save(text)}
          className="input min-h-72 font-mono text-sm leading-6"
          placeholder={
            teacher
              ? L("What you covered, new words, tips, homework… Use the buttons above for headings, lists, tables and links.", "Nội dung buổi học, quy tắc, câu hay sai, bài về nhà")
              : L("Your own notes for this lesson. Only you can see them.", "Ghi chép riêng của bạn cho buổi này")
          }
          aria-label={teacher ? L("Lesson notes for the class", "Bài giảng của buổi học") : L("My notes", "Ghi chép của tôi")}
        />
      ) : (
        <div className="min-h-32 rounded-2xl border-2 border-line bg-white p-4">
          {text.trim() ? (
            <NoteText text={text} />
          ) : (
            <p className="text-mute">
              {L("Nothing written yet. Press Write to start.", "Chưa có gì. Bấm Viết để bắt đầu.")}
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
              share.current = e.target.checked;
              void save(text);
            }}
          />
          {L("Share these notes with the class", "Cho cả lớp xem")}{" "}
          {shared
            ? L("(students can read them now)", "(học sinh đang đọc được)")
            : L("(only teachers see them until you tick this)", "(chưa chọn thì chỉ giáo viên thấy)")}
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
