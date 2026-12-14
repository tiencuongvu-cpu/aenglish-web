/**
 * Word of the Week: a Wordle-style game made from the vocabulary cards of recent news lessons.
 * Pure rules shared by the API route (which keeps the answer) and the check script. The browser
 * only ever gets the length and the colours for its guesses until the game is over.
 */
import { parseLesson } from "./lesson";
import { dayDiff, vnWeek } from "./pig/engine";

export const MAX_TRIES = 6;
/** Week 1 of the game (a Monday). */
const FIRST_WEEK = "2026-12-14";

/** c = right letter in the right place, p = in the word but somewhere else, a = not in the word. */
export type Mark = "c" | "p" | "a";

export type WordPick = {
  week: string;
  number: number;
  word: string;
  meaning: string;
  example: string;
  slug: string;
  title: string;
  level: string | null;
};

type PostLike = { kind: string; slug: string; title: string; body: string; level: string | null; published_at: string | null };

/** The Monday (VN time) a week key starts, as a real instant: 00:00 in Vietnam = 17:00 UTC the day before. */
const weekStart = (week: string) => Date.parse(`${week}T00:00:00Z`) - 7 * 3600_000;

export function gameNumber(week: string) {
  return Math.max(1, Math.floor(dayDiff(FIRST_WEEK, week) / 7) + 1);
}

/** Small stable string hash (FNV-1a), so every server picks the same word. */
function hash(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

type Candidate = Omit<WordPick, "week" | "number">;

/** Single plain words (no capitals, spaces or hyphens) of 4–7 letters from the lessons' vocabulary cards. */
export function candidates(posts: PostLike[]): Candidate[] {
  const seen = new Set<string>();
  const out: Candidate[] = [];
  for (const p of posts) {
    for (const b of parseLesson(p.body)) {
      if (b.type !== "vocab") continue;
      for (const v of b.items) {
        const w = v.word.trim();
        if (!/^[a-z]{4,7}$/.test(w) || seen.has(w)) continue;
        seen.add(w);
        out.push({ word: w, meaning: v.meaning, example: v.example, slug: p.slug, title: p.title, level: p.level });
      }
    }
  }
  return out;
}

const DAY = 86400000;

/** News lessons published before a time, newest first. */
function newsBefore(posts: PostLike[], t: number) {
  return posts
    .filter((p) => p.kind === "news" && p.published_at && Date.parse(p.published_at) < t)
    .sort((a, b) => Date.parse(b.published_at!) - Date.parse(a.published_at!));
}

const five = (list: Candidate[]) => list.filter((c) => c.word.length === 5);
const choose = (pool: Candidate[], week: string) => pool[hash(`aenglish-word-${week}`) % pool.length];

/**
 * The word for one week. Only lessons published BEFORE the week began count, so a lesson published
 * mid-week never changes the word. Choices in order (5 letters first, never last week's word if
 * there is another): a word from last week's new lessons that older lessons don't have, any word
 * from last week's lessons, then any word from the latest lessons.
 */
function pickFor(posts: PostLike[], week: string, depth = 2): Candidate | null {
  const start = weekStart(week);
  const before = newsBefore(posts, start);
  const recent = before.filter((p) => Date.parse(p.published_at!) >= start - 7 * DAY);
  const older = before.filter((p) => Date.parse(p.published_at!) < start - 7 * DAY);
  const recentWords = candidates(recent);
  const olderWords = new Set(candidates(older.slice(0, 30)).map((c) => c.word));
  const fresh = recentWords.filter((c) => !olderWords.has(c.word));
  const latest = (n: number) => candidates(before.slice(0, n));
  const tiers = [five(fresh), five(recentWords), fresh, recentWords, five(latest(6)), latest(6), five(latest(30)), latest(30), latest(Infinity)];
  const avoid = depth > 0 ? pickFor(posts, vnWeek(new Date(start - DAY)), depth - 1)?.word : undefined;
  for (const pool of tiers) {
    const ok = pool.filter((c) => c.word !== avoid);
    if (ok.length) return choose(ok, week);
  }
  return tiers[tiers.length - 1][0] ?? null; // the only word there is
}

/** This week's word (the same for everyone from Monday to Sunday, Vietnam time). Null when no lesson has a usable word. */
export function pickWord(posts: PostLike[], now = new Date()): WordPick | null {
  const week = vnWeek(now);
  // Reading the lessons takes a few dozen ms, so the answer is remembered until the lessons change.
  const sig = `${week}|${posts.length}|${posts.reduce((n, p) => n + p.body.length + (Date.parse(p.published_at ?? "") || 0), 0)}`;
  if (memo.has(sig)) return memo.get(sig)!;
  const c = pickFor(posts, week);
  const pick = c ? { ...c, week, number: gameNumber(week) } : null;
  if (memo.size > 20) memo.clear();
  memo.set(sig, pick);
  return pick;
}
const memo = new Map<string, WordPick | null>();

/** Colours for one guess. Repeated letters are handled like the classic game: exact matches first, then each
 *  remaining letter of the answer can turn only one other guess letter yellow. */
export function markGuess(guess: string, answer: string): Mark[] {
  const g = guess.toLowerCase().split("");
  const a = answer.toLowerCase().split("");
  const marks: Mark[] = g.map(() => "a");
  const left: Record<string, number> = {};
  g.forEach((ch, i) => {
    if (a[i] === ch) marks[i] = "c";
    else if (a[i] !== undefined) left[a[i]] = (left[a[i]] ?? 0) + 1;
  });
  // letters of the answer beyond the guess length (never happens in the game, but keeps the function total)
  for (let i = g.length; i < a.length; i++) left[a[i]] = (left[a[i]] ?? 0) + 1;
  g.forEach((ch, i) => {
    if (marks[i] === "c") return;
    if ((left[ch] ?? 0) > 0) {
      marks[i] = "p";
      left[ch]--;
    }
  });
  return marks;
}

/** A guess the server accepts: only letters a–z, the right length. Returns the clean guess or null. */
export function cleanGuess(raw: unknown, length: number): string | null {
  if (typeof raw !== "string") return null;
  const g = raw.trim().toLowerCase();
  return g.length === length && /^[a-z]+$/.test(g) ? g : null;
}

/** Spoiler-free result grid for sharing. */
export function shareText(number: number, marks: Mark[][], solved: boolean, url: string) {
  const rows = marks.map((r) => r.map((m) => (m === "c" ? "🟩" : m === "p" ? "🟨" : "⬜")).join(""));
  return `Aenglish Word of the Week #${number} ${solved ? marks.length : "X"}/${MAX_TRIES}\n\n${rows.join("\n")}\n\n${url}`;
}
