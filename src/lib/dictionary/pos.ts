/** Light part of the dictionary that client components may import (no data tables). */
export type DictEntry = {
  /** Part-of-speech code, e.g. "n C", "v", "phr v" (see posLabel). */
  pos?: string;
  /** British pronunciation, IPA without slashes. */
  uk?: string;
  /** American pronunciation, IPA without slashes. */
  us?: string;
  /** Short Vietnamese meaning. */
  vi?: string;
};

const POS_LABEL: Record<string, [string, string?]> = {
  "n C": ["noun", "C"],
  "n U": ["noun", "U"],
  "n C or U": ["noun", "C or U"],
  "n pl": ["noun", "plural"],
  n: ["noun"],
  v: ["verb"],
  adj: ["adjective"],
  adv: ["adverb"],
  "phr v": ["phrasal verb"],
  phrase: ["phrase"],
  idiom: ["idiom"],
  prep: ["preposition"],
  excl: ["exclamation"],
  num: ["number"],
  modal: ["modal verb"],
};

/** "n C" -> ["noun", "C"]: the word class and the grammar code shown in square brackets. */
export function posLabel(pos?: string): [string, string?] | null {
  if (!pos) return null;
  return POS_LABEL[pos] ?? [pos];
}
