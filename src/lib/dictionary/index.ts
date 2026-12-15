/**
 * Dictionary entries for the site's vocabulary, in the style of a learner's dictionary:
 * part of speech (with [C]/[U] for nouns), UK and US pronunciation in IPA, and a Vietnamese gloss.
 * Definitions and examples come from each lesson or book; this module adds the rest.
 *
 * data/senses.json  "word|meaning" -> [pos, vi, uk, us, example, word, meaning]   (every vocabulary item on the site, checked by hand)
 * data/ipa.json     "word" or "word#pos" -> [uk, us]       (fallback for new lessons; open sources, see LICENSES.md)
 *
 * Server only: the two tables are large, so client components get the entry as props.
 */
import SENSES_RAW from "./data/senses.json";
import IPA_RAW from "./data/ipa.json";

export type { DictEntry } from "./pos";
import type { DictEntry } from "./pos";
export { posLabel } from "./pos";

/** [pos, vi, uk, us, example, word as written, meaning as written] */
type Row = [string, string, string | null, string | null, string, string, string];

/** Normalise a word or meaning for lookup: no markup, single spaces, lower case, no final full stop. */
export function dictKey(s: string): string {
  return s
    .replace(/\[\[|\]\]|\*\*/g, "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.;]$/, "")
    .toLowerCase();
}

const SENSES = new Map<string, Row>();
const BY_WORD = new Map<string, Row>();
for (const [k, row] of Object.entries(SENSES_RAW as unknown as Record<string, Row>)) {
  const bar = k.indexOf("|");
  const w = dictKey(k.slice(0, bar));
  SENSES.set(w + "|" + dictKey(k.slice(bar + 1)), row);
  if (!BY_WORD.has(w)) BY_WORD.set(w, row);
}
const IPA = IPA_RAW as unknown as Record<string, [string, string]>;

/** Weak forms of function words inside a phrase: [uk, us]. */
const WEAK: Record<string, [string, string]> = {
  a: ["ə", "ə"], an: ["ən", "ən"], the: ["ðə", "ðə"], of: ["əv", "əv"], to: ["tə", "tə"],
  for: ["fə", "fɚ"], and: ["ənd", "ənd"], at: ["ət", "ət"], as: ["əz", "əz"], from: ["frəm", "frəm"],
  you: ["jə", "jə"], your: ["jə", "jɚ"], be: ["bi", "bi"], will: ["wəl", "wəl"],
};
const VOWEL_START = /^[aeiou]/i;

function wordIpa(raw: string, next?: string, inPhrase = false): [string, string] | null {
  let w = raw.toLowerCase().replace(/’/g, "'");
  if (inPhrase && WEAK[w]) {
    if (w === "the" && next && VOWEL_START.test(next)) return ["ði", "ði"];
    if (w === "to" && next && VOWEL_START.test(next)) return ["tu", "tu"];
    return WEAK[w];
  }
  let suffix = "";
  if (w.endsWith("'s") && !IPA[w]) {
    w = w.slice(0, -2);
    suffix = "s";
  }
  const hit = IPA[w];
  if (!hit) return null;
  if (!suffix) return hit;
  const add = (x: string) => {
    const end = x.replace(/[ˈˌ]/g, "");
    if (/(s|z|ʃ|ʒ|tʃ|dʒ)$/.test(end)) return x + "ɪz";
    if (/(p|t|k|f|θ)$/.test(end)) return x + "s";
    return x + "z";
  };
  return [add(hit[0]), add(hit[1])];
}

/** Pronunciation of a headword not in the checked table: each alternative ("a / b") word by word. */
export function composeIpa(head: string): { uk?: string; us?: string } {
  const alts = head
    .replace(/\(.*?\)/g, " ")
    .replace(/…|\.\.\.|\?|!|\+ ?verb|\+ ?noun|\+ ?-ing/g, " ")
    .split(" / ")
    .map((a) => a.trim())
    .filter(Boolean);
  const uk: string[] = [];
  const us: string[] = [];
  for (const a of alts) {
    const toks = a.match(/[^\W\d_][\w'’-]*/gu) ?? [];
    if (!toks.length) return {};
    const many = toks.length > 1;
    const parts: [string, string][] = [];
    for (let i = 0; i < toks.length; i++) {
      const r = wordIpa(toks[i], toks[i + 1], many);
      if (!r) return {};
      parts.push(r);
    }
    uk.push(parts.map((p) => p[0]).join(" "));
    us.push(parts.map((p) => p[1]).join(" "));
  }
  return uk.length ? { uk: uk.join(" / "), us: us.join(" / ") } : {};
}

/**
 * The entry for one vocabulary item. With the meaning, the exact sense is found (part of speech and
 * stress can differ: REcord n, reCORD v); without it, the first sense of the word.
 */
export function lookup(word: string, meaning?: string): DictEntry {
  const w = dictKey(word);
  const row = (meaning !== undefined ? SENSES.get(w + "|" + dictKey(meaning)) : undefined) ?? (meaning === undefined ? BY_WORD.get(w) : undefined);
  if (row) return { pos: row[0], vi: row[1], uk: row[2] ?? undefined, us: row[3] ?? undefined };
  return composeIpa(word);
}

export type DictSense = { word: string; meaning: string; example: string; entry: DictEntry };

/** Every checked sense on the site, A–Z, for the dictionary page. */
export function allSenses(): DictSense[] {
  const out: DictSense[] = [];
  for (const row of Object.values(SENSES_RAW as unknown as Record<string, Row>)) {
    out.push({ word: row[5], meaning: row[6], example: row[4], entry: { pos: row[0], vi: row[1], uk: row[2] ?? undefined, us: row[3] ?? undefined } });
  }
  return out.sort((a, b) => a.word.localeCompare(b.word, "en", { sensitivity: "base" }));
}

