/**
 * The An English lesson format: plain text that teachers can type in the post editor.
 *
 *   (blank line)             starts a new block
 *   ## Heading               section heading
 *   - item                   bullet list
 *   > text                   tip box
 *   word :: meaning :: example     vocabulary card (every line of the block)
 *   ? Question               quiz question, followed by options:
 *   ( ) wrong option / (x) right option
 *   **bold** and *italic*    inside any text
 */

export type VocabItem = { word: string; meaning: string; example: string };
export type QuizItem = { question: string; options: { text: string; correct: boolean }[] };

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "ul"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "vocab"; items: VocabItem[] }
  | { type: "quiz"; items: QuizItem[] };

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
    if (first.startsWith("? ")) {
      const q: QuizItem = { question: first.slice(2).trim(), options: [] };
      for (const l of lines.slice(1)) {
        const m = l.match(/^\((x|X| )?\)\s*(.*)$/);
        if (m) q.options.push({ text: m[2], correct: (m[1] ?? "").toLowerCase() === "x" });
      }
      const prev = blocks[blocks.length - 1];
      if (prev?.type === "quiz") prev.items.push(q);
      else blocks.push({ type: "quiz", items: [q] });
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
export function inline(text: string): { t: string; b?: boolean; i?: boolean }[] {
  const parts: { t: string; b?: boolean; i?: boolean }[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push({ t: text.slice(last, m.index) });
    if (m[1]) parts.push({ t: m[1], b: true });
    else parts.push({ t: m[2], i: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ t: text.slice(last) });
  return parts;
}
