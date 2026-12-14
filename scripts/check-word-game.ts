/**
 * Checks the Word of the Week rules: colours for repeated letters, guess cleaning, the weekly pick
 * (same all week in Vietnam time, changes on Monday, never uses a lesson published mid-week) and
 * that every one of the 2026 archive weeks has a word. Run: npx jiti scripts/check-word-game.ts
 */
import { NEWS_2026 } from "../src/lib/content/news-2026";
import { candidates, cleanGuess, gameNumber, markGuess, pickWord, shareText } from "../src/lib/word-game";

let bad = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) bad++;
  console.log(ok ? "✓" : "✗", name, ok ? "" : `got ${JSON.stringify(got)} want ${JSON.stringify(want)}`);
};
const m = (g: string, a: string) => markGuess(g, a).join("");

// --- colours (c = right place, p = elsewhere, a = absent)
eq("exact", m("halve", "halve"), "ccccc");
eq("none", m("dumpy", "halve"), "aaaaa");
eq("anagram", m("leahv", "halve"), "ppppp");
eq("repeated guess letter, one in answer: only the first is yellow", m("llama", "halve"), "papaa");
eq("exact match wins over an earlier copy", m("lolly", "halve"), "aacaa");
eq("repeat in answer and guess", m("geese", "eerie"), "acpac");
eq("speed vs abide", m("speed", "abide"), "aapap");
eq("eerie vs there", m("eerie", "there"), "papac");
eq("exact plus extra same letter", m("sassy", "class"), "ppaca");
eq("all same letters", m("aaaaa", "llama"), "aacac");

// --- cleaning
eq("clean ok", cleanGuess(" HaLvE ", 5), "halve");
eq("clean wrong length", cleanGuess("halv", 5), null);
eq("clean not letters", cleanGuess("hal3e", 5), null);
eq("clean accent", cleanGuess("halvé", 5), null);
eq("clean not string", cleanGuess(12345, 5), null);

// --- weekly pick on the archive (dates are Mondays at 00:00 UTC, like the demo)
const posts = NEWS_2026.map((l) => ({ kind: "news", slug: l.slug, title: l.title, body: l.body, level: l.level, published_at: `${l.date}T00:00:00.000Z` }));
const at = (iso: string) => pickWord(posts, new Date(iso));
const monday = at("2026-12-13T17:00:00Z"); // Monday 14 Dec 00:00 Vietnam
const sunday = at("2026-12-20T16:59:00Z"); // Sunday 20 Dec 23:59 Vietnam
const before = at("2026-12-13T16:59:00Z"); // Sunday 13 Dec 23:59 Vietnam
eq("week key Monday", monday?.week, "2026-12-14");
eq("same word all week", sunday?.word, monday?.word);
eq("game number 1", monday?.number, 1);
eq("game number 2", at("2026-12-21T05:00:00Z")?.number, 2);
eq("previous week is another week", before?.week, "2026-12-07");
console.log("  this week:", monday?.word, "from", monday?.slug, "| last week:", before?.word);
if (monday && before && monday.word === before.word) {
  bad++;
  console.log("✗ repeated last week's word");
}
// a lesson published on Wednesday of this week must not change this week's word
const midweek = [...posts, { kind: "news", slug: "x-mid", title: "Mid", body: "## Key vocabulary\n\nzebra :: an animal :: a zebra", level: "A2", published_at: "2026-12-16T03:00:00Z" }];
eq("mid-week lesson ignored", pickWord(midweek, new Date("2026-12-18T03:00:00Z"))?.word, monday?.word);
// blog posts and proper nouns / phrases never count
eq("only single lowercase words", candidates([{ kind: "news", slug: "s", title: "t", level: null, published_at: null, body: "Story.\n\n## Key vocabulary\n\nset aside :: keep :: x\nNASA :: space :: x\nwell-off :: rich :: x\ncrane :: bird :: x\nfluently :: easily :: x" }]).map((c) => c.word), ["crane"]);
eq("no posts -> no word", pickWord([], new Date()), null);

// every week of the archive year gives a word of 4–7 letters, mostly 5
let five = 0;
let weeks = 0;
const words: string[] = [];
for (let t = Date.parse("2026-01-12T05:00:00Z"); t < Date.parse("2027-01-05T00:00:00Z"); t += 7 * 86400000) {
  const p = pickWord(posts, new Date(t));
  weeks++;
  if (!p || !/^[a-z]{4,7}$/.test(p.word)) {
    bad++;
    console.log("✗ no good word for", new Date(t).toISOString());
    continue;
  }
  if (p.word.length === 5) five++;
  words.push(p.word);
}
console.log(`  ${weeks} weeks: ${five} five-letter words, ${new Set(words).size} different; back-to-back repeats: ${words.filter((w, i) => i && words[i - 1] === w).length}`);
if (words.some((w, i) => i && words[i - 1] === w)) bad++;

// share text has no letters of the answer
const s = shareText(3, [markGuess("crane", "halve"), markGuess("halve", "halve")], true, "https://aenglish.online/word-game");
eq("share text", s, "Aenglish Word of the Week #3 2/6\n\n⬜⬜🟨⬜🟩\n🟩🟩🟩🟩🟩\n\nhttps://aenglish.online/word-game");
eq("game number never below 1", gameNumber("2026-01-05"), 1);

console.log(bad ? `\n${bad} problem(s)` : "\nAll word game checks passed.");
process.exit(bad ? 1 : 0);
