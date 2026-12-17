/**
 * Writing boxes inside lessons (migration 010, table lesson_writings).
 * A box goes under each task of "## IELTS Writing practice" (Task 1, Task 2) and at the end of
 * every section whose heading starts with "Write". The same function runs in the browser (to place
 * the boxes) and on the server (to find the prompt text: the server never trusts the browser's copy).
 */
import type { Block } from "@/lib/lesson";
import { visualText } from "@/lib/writing/visual-text";

export type WritingPart = {
  part: string; // stable id inside one lesson, e.g. "ielts-task-1" or "write"
  label: string; // shown above the box
  prompt: string; // plain text of the task, saved with the answer
  after: number; // index of the block the box comes after
  target: number | null; // words to aim for, read from the task ("at least 150 words", "80–120 words")
  ielts: 1 | 2 | null; // IELTS Writing task number, if this is one
};

export const MAX_WRITING = 15000;

/** Words in a piece of writing (the same count in the browser and on the server). */
export const countWords = (s: string) => (s.match(/[A-Za-z0-9À-ỹ][A-Za-z0-9À-ỹ'’\-]*/g) ?? []).length;

const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1");

function blockText(b: Block): string {
  switch (b.type) {
    case "p":
      return plain(b.text);
    case "ul":
      return b.items.map((x) => `- ${plain(x)}`).join("\n");
    case "table":
      return [b.head, ...b.rows].map((r) => r.map(plain).join(" | ")).join("\n");
    case "visual":
      return visualText(b.visual);
    default:
      return ""; // tips, vocab and exercises are not part of the task
  }
}

function targetOf(prompt: string): number | null {
  const range = prompt.match(/(\d{2,3})\s*[–-]\s*(\d{2,3})\s*words/i);
  if (range) return Number(range[1]);
  const least = prompt.match(/at least (\d{2,3}) words/i);
  return least ? Number(least[1]) : null;
}

const TASK = /^\*{0,2}Task\s*([12])\b/i;
const isSource = (b: Block) => b.type === "p" && /^\*{0,2}(source|sources|text written)\b/i.test(b.text);

/** Where the writing boxes of a lesson go, in page order. */
export function writingPartsOf(blocks: Block[]): WritingPart[] {
  const out: WritingPart[] = [];
  const used = new Set<string>();
  const add = (part: string, label: string, from: number, to: number, ielts: 1 | 2 | null) => {
    // A closing "Source of facts: …" line is not part of the task: the box goes above it.
    while (to >= from && isSource(blocks[to])) to--;
    let id = part.slice(0, 70) || "write";
    for (let n = 2; used.has(id); n++) id = `${part.slice(0, 70)}-${n}`;
    used.add(id);
    const prompt = blocks
      .slice(from, to + 1)
      .map(blockText)
      .filter(Boolean)
      .join("\n\n")
      .slice(0, 4000);
    out.push({ part: id, label, prompt, after: to, target: targetOf(prompt), ielts });
  };

  for (let i = 0; i < blocks.length; i++) {
    const h = blocks[i];
    if (h.type !== "h2") continue;
    let end = i;
    while (end + 1 < blocks.length && blocks[end + 1].type !== "h2") end++;
    if (/^IELTS Writing/i.test(h.text)) {
      const tasks: { n: 1 | 2; at: number }[] = [];
      for (let j = i + 1; j <= end; j++) {
        const b = blocks[j];
        const m = b.type === "p" ? b.text.match(TASK) : null;
        if (m) tasks.push({ n: Number(m[1]) as 1 | 2, at: j });
      }
      if (!tasks.length) add("ielts-writing", h.text, i + 1, end, null);
      tasks.forEach((t, k) => add(`ielts-task-${t.n}`, `IELTS Writing Task ${t.n}`, t.at, k + 1 < tasks.length ? tasks[k + 1].at - 1 : end, t.n));
    } else if (/^write/i.test(h.text)) {
      add(h.id || "write", h.text, i + 1, end, null);
    }
    i = end;
  }
  return out;
}
