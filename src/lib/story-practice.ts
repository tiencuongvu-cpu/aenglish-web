/**
 * Shadowing and dictation helpers (pure, used in the browser and by scripts/check-story-practice.ts):
 * split a story into sentences and compare what a student said or typed with a sentence, word by word.
 */

const ABBR = /\b(?:Mr|Mrs|Ms|Dr|Prof|St|Jr|Sr|vs|etc|e\.g|i\.e|U\.S|U\.K|a\.m|p\.m|No|Inc|Ltd|Co)\.$/i;
const MAX_WORDS = 26;

const wordCount = (s: string) => s.split(/\s+/).filter(Boolean).length;

/** Long sentences are hard to repeat: cut them at a comma, semicolon or colon near the middle. */
function cutLong(s: string): string[] {
  if (wordCount(s) <= MAX_WORDS) return [s];
  const words = s.split(/\s+/);
  let best = -1;
  let bestGap = Infinity;
  words.forEach((w, i) => {
    if (i < 5 || words.length - i - 1 < 5 || !/[,;:]$/.test(w)) return;
    const gap = Math.abs(i + 1 - words.length / 2);
    if (gap < bestGap) {
      best = i;
      bestGap = gap;
    }
  });
  if (best < 0) return [s];
  return [...cutLong(words.slice(0, best + 1).join(" ")), ...cutLong(words.slice(best + 1).join(" "))];
}

/** The story as practice sentences (at least 3 words each). */
export function splitSentences(text: string): string[] {
  const out: string[] = [];
  for (const para of text.replace(/[*_#`]/g, "").split(/\n+/)) {
    const clean = para.replace(/\s+/g, " ").trim();
    if (!clean) continue;
    const parts: string[] = [];
    let cur = "";
    // a sentence ends at . ! ? (plus closing quotes/brackets) followed by a space
    for (const piece of clean.split(/(?<=[.!?]["'”’)\]]*)\s+/)) {
      cur = cur ? `${cur} ${piece}` : piece;
      const prevWord = cur.split(" ").pop() ?? "";
      if (ABBR.test(prevWord) || /^[A-Z]\.$/.test(prevWord)) continue; // "Dr." or an initial: not the end
      parts.push(cur);
      cur = "";
    }
    if (cur) parts.push(cur);
    for (const p of parts) out.push(...cutLong(p.trim()));
  }
  return out.filter((s) => wordCount(s) >= 3);
}

const NUMBERS: Record<string, string> = {
  zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10",
  eleven: "11", twelve: "12", thirteen: "13", fourteen: "14", fifteen: "15", sixteen: "16", seventeen: "17", eighteen: "18",
  nineteen: "19", twenty: "20", thirty: "30", forty: "40", fifty: "50", sixty: "60", seventy: "70", eighty: "80", ninety: "90", hundred: "100",
};

/** The form used for comparing: lower case, letters and digits only, number words as digits. */
export function wordKey(w: string) {
  const k = w
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9.]/g, "")
    .replace(/\.(?!\d)/g, "")
    .replace(/^\./, "");
  return NUMBERS[k] ?? k;
}

/** Words as shown (hyphenated words become two, so "well-known" can match "well known"). */
export function displayWords(s: string) {
  return s.match(/[^\s\-–—]+[\-–—]?/g) ?? [];
}

export type WordMark = { text: string; ok: boolean };
export type Comparison = {
  words: WordMark[]; // the sentence, each word marked heard/typed (ok) or missing
  extra: string[]; // words said or typed that are not in the sentence
  correct: number;
  total: number;
  pct: number;
};

/**
 * Compare an attempt with the target sentence using the longest common run of words in order
 * (so one missing word doesn't make every later word wrong).
 * mode "speak": % = words heard / words in the sentence (extra words are not counted: recognisers add some).
 * mode "type":  % = correct words / (words in the sentence + extra words typed).
 */
export function compareWords(target: string, attempt: string, mode: "speak" | "type"): Comparison {
  const tw = displayWords(target).map((text) => ({ text, key: wordKey(text) }));
  const scored = tw.filter((w) => w.key);
  const aw = displayWords(attempt).map((text) => ({ text, key: wordKey(text) })).filter((w) => w.key);
  const n = scored.length;
  const m = aw.length;
  const dp = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = scored[i].key === aw[j].key ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const okT = new Set<number>();
  const okA = new Set<number>();
  for (let i = 0, j = 0; i < n && j < m; ) {
    if (scored[i].key === aw[j].key) {
      okT.add(i);
      okA.add(j);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  let si = 0;
  const words = tw.map((w) => (w.key ? { text: w.text, ok: okT.has(si++) } : { text: w.text, ok: true }));
  const extra = aw.filter((_, j) => !okA.has(j)).map((w) => w.text);
  const correct = okT.size;
  const total = n;
  const denom = mode === "type" ? n + extra.length : n;
  return { words, extra, correct, total, pct: denom ? Math.round((100 * correct) / denom) : 0 };
}
