/**
 * The Aenglish lesson format: plain text that teachers can type in the post editor.
 *
 *   (blank line)             starts a new block
 *   ## Heading               section heading
 *   - item                   bullet list
 *   > text                   tip box
 *   word :: meaning :: example     vocabulary card (every line of the block)
 *   ? Question               quiz question, followed by options ("? #9 Question" shows it as question 9,
 *                            as an exam paper numbers straight through):
 *   ( ) wrong option / (x) right option
 *   _ Sentence with a [[gap]]    gap-fill line (IELTS sentence / summary completion);
 *                            [[answer|other answer]] accepts several answers
 *   _~ NO MORE THAN TWO WORDS    (first line of a gap block, optional) the word limit of the task:
 *                            an answer over the limit is wrong, as in the real test
 *   | a | b | c |            table row (first row = headings), e.g. for IELTS Writing Task 1
 *   **bold** and *italic*    inside any text; ^^ea^^ underlines letters (pronunciation questions)
 *   @audio /path.mp3         an audio player (course units; the file is loaded only when played)
 *   @timer 60                a countdown for a timed paper (Grade 10 Entrance mock exams), started by the student
 *   @visual {json}           a Writing Task 1 chart, process diagram or map (course units; one Visual as JSON)
 *   + Summary                a closed box that opens on a click; the lines below it are inside
 *                            (course units: listening scripts and model answers)
 */
import { canon, withinLimit } from "@/lib/ielts-tests/answer-rules";

/** `entry` (part of speech, UK/US IPA, Vietnamese) is added on the server by enrichVocab() in lib/dictionary/enrich. */
export type VocabItem = { word: string; meaning: string; example: string; entry?: import("./dictionary/pos").DictEntry };
/** `no`: the question's number on the page when the paper numbers straight through ("? #9 …"); otherwise 1, 2, 3 in the quiz. */
export type QuizItem = { question: string; options: { text: string; correct: boolean }[]; no?: number };
/** A gap-fill line: plain text parts and gaps (each gap lists the accepted answers). */
export type GapPart = { t: string } | { answers: string[]; limit?: string };
export type GapItem = GapPart[];

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "ul"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "vocab"; items: VocabItem[] }
  | { type: "quiz"; items: QuizItem[] }
  | { type: "gaps"; items: GapItem[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "audio"; src: string }
  | { type: "visual"; visual: import("./writing/types").Visual }
  | { type: "timer"; minutes: number }
  | { type: "details"; summary: string; lines: string[] };

function parseGapLine(line: string, limit?: string): GapItem {
  const parts: GapPart[] = [];
  const re = /\[\[(.+?)\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push({ t: line.slice(last, m.index) });
    const answers = m[1].split("|").map((a) => a.trim()).filter(Boolean);
    parts.push(limit ? { answers, limit } : { answers });
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push({ t: line.slice(last) });
  return parts;
}

const cells = (l: string) => l.replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

/** Compare a typed answer with an accepted one: case, spaces, final dots and a leading "the/a" do not matter. */
/** Is a typed gap answer right? Within the task's word limit (if it has one) and the same as one accepted answer. */
export function gapRight(typed: string, gap: { answers: string[]; limit?: string }) {
  if (gap.limit && typed.trim() && !withinLimit(typed.trim(), gap.limit)) return false;
  return gap.answers.some((a) => sameAnswer(typed, a));
}

export function sameAnswer(typed: string, answer: string) {
  const norm = (x: string) =>
    x
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[.,!?;:"]+/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^(the|a|an) /, "");
  if (norm(typed) === "") return false;
  // Also as the real test marks (src/lib/ielts-tests/answer-rules.ts): UK or US spelling, numbers in figures or words, times and dates in any usual form.
  return norm(typed) === norm(answer) || canon(typed) === canon(answer);
}

const anchor = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function parseLesson(body: string): Block[] {
  const raw = body.replace(/\r\n/g, "\n").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const blocks: Block[] = [];
  for (const chunk of raw) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    const first = lines[0];

    if (first.startsWith("## ")) {
      const text = first.slice(3).trim();
      blocks.push({ type: "h2", text, id: anchor(text) });
      if (lines.length > 1) blocks.push({ type: "p", text: lines.slice(1).join("\n") });
      continue;
    }
    if (first.startsWith("@audio ") && lines.length === 1) {
      blocks.push({ type: "audio", src: first.slice(7).trim() });
      continue;
    }
    if (/^@timer \d{1,3}$/.test(first) && lines.length === 1) {
      blocks.push({ type: "timer", minutes: Number(first.slice(7)) });
      continue;
    }
    if (first.startsWith("@visual ") && lines.length === 1) {
      try {
        blocks.push({ type: "visual", visual: JSON.parse(first.slice(8)) });
      } catch {
        blocks.push({ type: "p", text: "(The chart could not be shown.)" });
      }
      continue;
    }
    if (first.startsWith("+ ")) {
      blocks.push({ type: "details", summary: first.slice(2).trim(), lines: lines.slice(1) });
      continue;
    }
    if (first.startsWith("? ")) {
      const head = first.slice(2).trim();
      const num = /^#(\d{1,3})(?:\s+|$)/.exec(head);
      const q: QuizItem = num ? { question: head.slice(num[0].length).trim(), options: [], no: Number(num[1]) } : { question: head, options: [] };
      for (const l of lines.slice(1)) {
        const m = l.match(/^\((x|X| )?\)\s*(.*)$/);
        if (m) q.options.push({ text: m[2], correct: (m[1] ?? "").toLowerCase() === "x" });
      }
      const prev = blocks[blocks.length - 1];
      if (prev?.type === "quiz") prev.items.push(q);
      else blocks.push({ type: "quiz", items: [q] });
      continue;
    }
    if (lines.every((l) => l.startsWith("_ ") || l.startsWith("_~ "))) {
      const limit = lines.find((l) => l.startsWith("_~ "))?.slice(3).trim() || undefined;
      const items = lines.filter((l) => l.startsWith("_ ")).map((l) => parseGapLine(l.slice(2).trim(), limit));
      const prev = blocks[blocks.length - 1];
      if (prev?.type === "gaps") prev.items.push(...items);
      else blocks.push({ type: "gaps", items });
      continue;
    }
    if (lines.every((l) => l.startsWith("|"))) {
      const rows = lines.filter((l) => !/^\|[\s:|-]+\|?$/.test(l)).map(cells);
      blocks.push({ type: "table", head: rows[0] ?? [], rows: rows.slice(1) });
      continue;
    }
    if (lines.every((l) => l.includes(" :: "))) {
      const items = lines.map((l) => {
        const [word = "", meaning = "", example = ""] = l.split(" :: ").map((x) => x.trim());
        return { word, meaning, example };
      });
      blocks.push({ type: "vocab", items });
      continue;
    }
    if (lines.every((l) => l.startsWith("- "))) {
      blocks.push({ type: "ul", items: lines.map((l) => l.slice(2).trim()) });
      continue;
    }
    if (first.startsWith("> ")) {
      blocks.push({ type: "tip", text: lines.map((l) => l.replace(/^>\s?/, "")).join(" ") });
      continue;
    }
    blocks.push({ type: "p", text: lines.join("\n") });
  }
  return blocks;
}

/** Plain text of the reading part (everything before the first heading), for Listen. */
export function readingText(blocks: Block[]) {
  const out: string[] = [];
  for (const b of blocks) {
    if (b.type === "h2") break;
    if (b.type === "p") out.push(b.text.replace(/\*+/g, ""));
  }
  return out.join("\n\n");
}

/** Inline **bold** and *italic* into simple tokens for rendering. */
export function inline(text: string): { t: string; b?: boolean; i?: boolean; u?: boolean }[] {
  const parts: { t: string; b?: boolean; i?: boolean; u?: boolean }[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\^\^(.+?)\^\^/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push({ t: text.slice(last, m.index) });
    if (m[1]) parts.push({ t: m[1], b: true });
    else if (m[3]) parts.push({ t: m[3], u: true });
    else parts.push({ t: m[2], i: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ t: text.slice(last) });
  return parts;
}
