"use client";

/**
 * Highlight and notes for reading passages and for the question paper in Reading and Listening,
 * like the computer-delivered IELTS test:
 * select words, then press Highlight or Note. Click a highlight to read, change or remove its note.
 * Marks are kept on this device with the test draft, so a reload keeps them.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type Mark = { s: number; e: number; note?: string };
export type Marks = Record<string, Mark[]>;

type Ctx = {
  marks: Marks;
  enabled: boolean;
  open: (id: string, i: number, el: HTMLElement) => void;
};
const MarksCtx = createContext<Ctx | null>(null);

/** One line that tells students the tools exist (they are hidden until text is selected). */
export function MarkTip({ where = "the passage or the questions" }: { where?: string }) {
  const ctx = useContext(MarksCtx);
  if (!ctx?.enabled) return null;
  return (
    <p className="mt-2 rounded-lg bg-butter-100 px-3 py-1.5 text-xs font-semibold text-ink-2">
      Tip: select words in {where} (on a phone, press and hold a word), then tap <b>Highlight</b> or{" "}
      <b>✎ Note</b>. Tap a question number to flag it for review.
    </p>
  );
}

/** Text that can carry highlights. `id` names the paragraph ("p0-3") or a piece of the question paper ("qt14"). */
export function MarkableText({ id, text }: { id: string; text: string }) {
  const ctx = useContext(MarksCtx);
  const list = ctx?.marks[id] ?? [];
  if (!ctx || !list.length) return <span data-mk={id}>{text}</span>;
  const out: React.ReactNode[] = [];
  let at = 0;
  list.forEach((m, i) => {
    if (m.s > at) out.push(text.slice(at, m.s));
    out.push(
      <mark
        key={i}
        role="button"
        tabIndex={0}
        title={
          m.note
            ? `Note: ${m.note}`
            : "Highlighted: click to add a note or remove it"
        }
        onClick={(e) => {
          // Inside an answer option, opening the note must not choose the option.
          e.preventDefault();
          ctx.open(id, i, e.currentTarget);
        }}
        onKeyDown={(e) => e.key === "Enter" && ctx.open(id, i, e.currentTarget)}
        className={`cursor-pointer rounded-sm px-0 text-inherit ${m.note ? "bg-sky-200 underline decoration-brand-600 decoration-2 underline-offset-2 after:ml-0.5 after:align-super after:text-[10px] after:font-bold after:text-brand-600 after:content-['✎']" : "bg-tang-400/70"}`}
      >
        {text.slice(m.s, m.e)}
      </mark>,
    );
    at = m.e;
  });
  if (at < text.length) out.push(text.slice(at));
  return <span data-mk={id}>{out}</span>;
}

export function addMark(list: Mark[], s: number, e: number, note?: string): Mark[] {
  let ns = s;
  let ne = e;
  const notes: string[] = [];
  const keep: Mark[] = [];
  for (const m of list) {
    if (m.e <= s || m.s >= e) keep.push(m);
    else {
      ns = Math.min(ns, m.s);
      ne = Math.max(ne, m.e);
      if (m.note) notes.push(m.note);
    }
  }
  if (note) notes.push(note);
  return [
    ...keep,
    { s: ns, e: ne, ...(notes.length ? { note: notes.join(" / ") } : {}) },
  ].sort((a, b) => a.s - b.s);
}

function offsetIn(root: Node, node: Node, off: number) {
  const r = document.createRange();
  r.setStart(root, 0);
  r.setEnd(node, off);
  return r.toString().length;
}

/** Wraps the test. Shows the small toolbar over a selection and the note box. */
export function MarksProvider({
  storeKey,
  enabled,
  children,
}: {
  storeKey: string;
  enabled: boolean;
  children: React.ReactNode;
}) {
  const key = `${storeKey}:marks`;
  const [marks, setMarks] = useState<Marks>({});
  const pressing = useRef(false);
  // Phones and tablets: true when the main pointer is a finger.
  const [touch, setTouch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const on = () => setTouch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const [bar, setBar] = useState<{
    id: string;
    s: number;
    e: number;
    x: number;
    y: number;
    overlaps: boolean;
  } | null>(null);
  const [box, setBox] = useState<{
    id: string;
    i: number;
    x: number;
    y: number;
    draft: string;
    isNew: boolean;
  } | null>(null);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setMarks(JSON.parse(raw));
    } catch {}
    loaded.current = true;
  }, [key]);
  useEffect(() => {
    if (!loaded.current) return;
    try {
      if (Object.keys(marks).length)
        localStorage.setItem(key, JSON.stringify(marks));
      else localStorage.removeItem(key);
    } catch {}
  }, [marks, key]);

  // Watch the selection (mouse and touch). Only a selection inside one markable piece of text counts
  // (a passage paragraph or a piece of question text, never an answer box).
  useEffect(() => {
    if (!enabled) return;
    let t: ReturnType<typeof setTimeout>;
    const check = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || !sel.rangeCount) {
          if (!pressing.current) setBar(null);
          return;
        }
        const range = sel.getRangeAt(0);
        const startEl = (
          range.startContainer.nodeType === 1
            ? range.startContainer
            : range.startContainer.parentElement
        ) as HTMLElement | null;
        const root = startEl?.closest<HTMLElement>("[data-mk]");
        if (!root) return setBar(null);
        const id = root.dataset.mk!;
        const len = root.textContent?.length ?? 0;
        const s = offsetIn(root, range.startContainer, range.startOffset);
        const e = root.contains(range.endContainer)
          ? offsetIn(root, range.endContainer, range.endOffset)
          : len;
        if (e - s < 1) return setBar(null);
        const rect = range.getBoundingClientRect();
        const overlaps = (marks[id] ?? []).some((m) => m.s < e && m.e > s);
        setBar({
          id,
          s,
          e,
          x: rect.left + rect.width / 2,
          y: rect.top,
          overlaps,
        });
      }, 220);
    };
    document.addEventListener("selectionchange", check);
    return () => {
      clearTimeout(t);
      document.removeEventListener("selectionchange", check);
    };
  }, [enabled, marks]);

  const clearSel = () => {
    pressing.current = false;
    window.getSelection()?.removeAllRanges();
  };
  const highlight = (withNote: boolean) => {
    if (!bar) return;
    const list = addMark(marks[bar.id] ?? [], bar.s, bar.e);
    setMarks({ ...marks, [bar.id]: list });
    if (withNote) {
      const i = list.findIndex((m) => m.s <= bar.s && m.e >= bar.e);
      setBox({
        id: bar.id,
        i,
        x: bar.x,
        y: bar.y,
        draft: list[i]?.note ?? "",
        isNew: true,
      });
    }
    setBar(null);
    clearSel();
  };
  const clearRange = () => {
    if (!bar) return;
    setMarks({
      ...marks,
      [bar.id]: (marks[bar.id] ?? []).filter(
        (m) => m.e <= bar.s || m.s >= bar.e,
      ),
    });
    setBar(null);
    clearSel();
  };
  const open = useCallback(
    (id: string, i: number, el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      setBox({
        id,
        i,
        x: r.left + r.width / 2,
        y: r.top,
        draft: marks[id]?.[i]?.note ?? "",
        isNew: false,
      });
    },
    [marks],
  );
  const saveNote = () => {
    if (!box) return;
    const list = [...(marks[box.id] ?? [])];
    if (list[box.i]) {
      const note = box.draft.trim().slice(0, 500);
      list[box.i] = {
        s: list[box.i].s,
        e: list[box.i].e,
        ...(note ? { note } : {}),
      };
      setMarks({ ...marks, [box.id]: list });
    }
    setBox(null);
  };
  const removeMark = () => {
    if (!box) return;
    setMarks({
      ...marks,
      [box.id]: (marks[box.id] ?? []).filter((_, j) => j !== box.i),
    });
    setBox(null);
  };

  const ctx = useMemo<Ctx>(
    () => ({ marks: enabled ? marks : {}, enabled, open }),
    [marks, open, enabled],
  );
  const place = (x: number, y: number, w: number) => ({
    left: Math.max(
      8,
      Math.min(
        x - w / 2,
        (typeof window === "undefined" ? 1000 : window.innerWidth) - w - 8,
      ),
    ),
    top: Math.max(8, y - 52),
  });

  return (
    <MarksCtx.Provider value={ctx}>
      {children}
      {enabled && bar && (
        <div
          role="toolbar"
          aria-label="Highlight tools"
          className={`fixed z-50 flex gap-1 rounded-xl border-2 border-ink bg-white p-1 shadow-lg ${touch ? "gap-2 p-1.5 [&>button]:px-4 [&>button]:py-2.5 [&>button]:text-base" : ""}`}
          style={
            touch
              ? // On phones the system's own copy menu sits above the selection, so the tools go at the bottom, above the question numbers.
                { left: "50%", transform: "translateX(-50%)", bottom: "calc(env(safe-area-inset-bottom, 0px) + 88px)" }
              : place(bar.x, bar.y, 250)
          }
          onMouseDown={(e) => e.preventDefault()}
          onPointerDown={() => {
            pressing.current = true;
          }}
        >
          <button
            type="button"
            className="rounded-lg bg-tang-400 px-2.5 py-1.5 text-sm font-bold"
            onClick={() => highlight(false)}
          >
            Highlight
          </button>
          <button
            type="button"
            className="rounded-lg bg-sky-200 px-2.5 py-1.5 text-sm font-bold"
            onClick={() => highlight(true)}
          >
            ✎ Note
          </button>
          {bar.overlaps && (
            <button
              type="button"
              className="rounded-lg px-2.5 py-1.5 text-sm font-bold text-rose-500"
              onClick={clearRange}
            >
              Clear
            </button>
          )}
        </div>
      )}
      {enabled && box && (
        <div
          role="dialog"
          aria-label="Note"
          className="fixed z-50 w-72 rounded-xl border-2 border-ink bg-white p-3 shadow-lg"
          style={
            touch
              ? { left: "50%", transform: "translateX(-50%)", top: 72, width: "min(18rem, calc(100vw - 16px))" }
              : { ...place(box.x, box.y, 288), top: Math.max(8, box.y - 190) }
          }
        >
          <p className="text-sm font-extrabold">Note</p>
          <textarea
            autoFocus
            value={box.draft}
            maxLength={500}
            onChange={(e) => setBox({ ...box, draft: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Escape") setBox(null);
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) saveNote();
            }}
            rows={3}
            className="input mt-1 w-full text-sm"
            placeholder="Your note, e.g. answer to Q5?"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            <button
              type="button"
              className="btn min-h-9 px-3 text-sm"
              onClick={saveNote}
            >
              Save
            </button>
            <button
              type="button"
              className="btn-ghost min-h-9 px-3 text-sm"
              onClick={() => setBox(null)}
            >
              {box.isNew ? "Skip" : "Close"}
            </button>
            <button
              type="button"
              className="ml-auto text-sm font-bold text-rose-500 underline"
              onClick={removeMark}
            >
              Remove highlight
            </button>
          </div>
        </div>
      )}
    </MarksCtx.Provider>
  );
}

/** Number of notes, for the header. */
export function countNotes(m: Marks) {
  return Object.values(m).reduce(
    (n, l) => n + l.filter((x) => x.note).length,
    0,
  );
}
