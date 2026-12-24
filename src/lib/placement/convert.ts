/**
 * Turns course exercises (src/lib/course/types.ts) into the question groups of the IELTS test player
 * (src/lib/ielts-tests/types.ts), so the level checks show and mark every question the same way as the tests.
 */
import type { Exercise } from "@/lib/course/types";
import type { GapAnswer, QGroup, Section } from "@/lib/ielts-tests/types";

const LETTERS = "ABCDEFGHIJ";
const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];

/** A counter that hands out question numbers in order. */
export type Numberer = { next: () => number };
export const numberer = (start = 1): Numberer => {
  let n = start;
  return { next: () => n++ };
};

/** "She [[is playing|'s playing]] now." -> line "She {1} now." and answer 1 = ["is playing", "'s playing"]. */
function gapLine(line: string, num: Numberer, answers: Record<number, GapAnswer>) {
  return line.replace(/\[\[([^\]]+)\]\]/g, (_, a: string) => {
    const n = num.next();
    answers[n] = { a: a.split("|").map((x) => x.trim()).filter(Boolean), why: "" };
    return `{${n}}`;
  });
}

/** One course exercise as one section of the test player. `open` exercises are left out (they need a teacher). */
export function sectionOf(e: Exercise, num: Numberer, opts: { pick?: number[]; instruction?: string } = {}): Section | null {
  const pick = <T,>(items: T[]) => (opts.pick ? opts.pick.map((i) => items[i]).filter((x): x is T => x !== undefined) : items);
  const instruction = opts.instruction ?? e.instruction;
  let group: QGroup;
  switch (e.kind) {
    case "choice":
      group = { kind: "mcq", items: pick(e.items).map((i) => ({ n: num.next(), text: i.q, options: i.options, answer: LETTERS[i.answer], why: "" })) };
      break;
    case "tfng": {
      const items = pick(e.items);
      const yn = items.some((i) => i.answer === "YES" || i.answer === "NO");
      group = { kind: yn ? "ynng" : "tfng", items: items.map((i) => ({ n: num.next(), text: i.q, answer: i.answer, why: "" })) };
      break;
    }
    case "headings":
      group = {
        kind: "headings",
        options: e.headings.map((h, i) => ({ key: ROMAN[i], text: h })),
        items: pick(e.items).map((i) => ({ n: num.next(), text: i.para, answer: ROMAN[i.answer], why: "" })),
      };
      break;
    case "match":
      group = {
        kind: "match",
        prompt: e.list,
        options: e.options.map((o, i) => ({ key: LETTERS[i], text: o })),
        reuse: true,
        items: pick(e.items).map((i) => ({ n: num.next(), text: i.q, answer: LETTERS[i.answer], why: "" })),
      };
      break;
    case "gaps": {
      const answers: Record<number, GapAnswer> = {};
      const lines = pick(e.items).map((l) => gapLine(l, num, answers));
      group = { kind: "gap", limit: "", lines, answers };
      break;
    }
    default:
      return null;
  }
  return { instruction, group };
}

/** Several exercises, without the ones that can't be marked by the site. */
export const sectionsOf = (es: Exercise[], num: Numberer): Section[] => es.map((e) => sectionOf(e, num)).filter((s): s is Section => !!s);

/** How many questions a section has. */
export function questionsIn(s: Section): number[] {
  const g = s.group;
  if (g.kind === "gap") return Object.keys(g.answers).map(Number);
  if (g.kind === "multi") return g.ns;
  return g.items.map((i) => i.n);
}
