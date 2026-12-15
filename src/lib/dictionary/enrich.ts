import type { Block } from "@/lib/lesson";
import { lookup } from "./index";

/** Course lessons write the word class before the meaning: "(noun) a nation …". */
const POS_PREFIX = /^\(([^()]*(?:\([^()]*\))?[^()]*)\)\s+/;

/**
 * Adds a dictionary entry to every vocabulary card. Call on the server before rendering LessonBody.
 * When the entry shows the part of speech, a "(noun)" prefix in the meaning is dropped so it is not shown twice.
 */
export function enrichVocab(blocks: Block[]): Block[] {
  return blocks.map((b) =>
    b.type === "vocab"
      ? {
          ...b,
          items: b.items.map((v) => {
            const e = lookup(v.word, v.meaning);
            if (e.pos) return { ...v, entry: e };
            const m = v.meaning.match(POS_PREFIX);
            if (m) {
              const bare = v.meaning.slice(m[0].length);
              const e2 = lookup(v.word, bare);
              if (e2.pos) return { ...v, meaning: bare, entry: e2 };
            }
            return { ...v, entry: e };
          }),
        }
      : b,
  );
}
