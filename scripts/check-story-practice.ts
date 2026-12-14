/**
 * Checks the shadowing / dictation helpers: sentence splitting on every 2026 archive story and the
 * word-by-word comparison. Run: npx jiti scripts/check-story-practice.ts
 */
import { NEWS_2026 } from "../src/lib/content/news-2026";
import { parseLesson, readingText } from "../src/lib/lesson";
import { compareWords, splitSentences } from "../src/lib/story-practice";

let bad = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) bad++;
  console.log(ok ? "✓" : "✗", name, ok ? "" : `\n    got  ${JSON.stringify(got)}\n    want ${JSON.stringify(want)}`);
};

eq("split basic", splitSentences("Hello there, friend. How are you today? I am fine!"), ["Hello there, friend.", "How are you today?", "I am fine!"]);
eq("abbreviations and decimals", splitSentences("Dr. Smith said 2.2 million children read. It rose by 5%."), ["Dr. Smith said 2.2 million children read.", "It rose by 5%."]);
eq("quote at the end", splitSentences('She called it a "ticking time bomb." Then she left the room.'), ['She called it a "ticking time bomb."', "Then she left the room."]);
eq("paragraphs", splitSentences("One two three.\n\nFour five six"), ["One two three.", "Four five six"]);
eq("short bits dropped", splitSentences("Why now? Reading enjoyment rose in 2026."), ["Reading enjoyment rose in 2026."]);
const long = "Secondary schools will have more freedom to plan, but they should give students regular reading time across the week, with a focus on whole books, poems and other literature.";
const cut = splitSentences(long);
eq("long sentence is cut at a comma", cut.length > 1 && cut.join(" ") === long, true);

const sp = (t: string, a: string) => compareWords(t, a, "speak");
const ty = (t: string, a: string) => compareWords(t, a, "type");
eq("perfect", sp("Reading for fun can change a life.", "reading for fun can change a life").pct, 100);
eq("one missed word", sp("Reading for fun can change a life.", "reading for fun change a life").words.filter((w) => !w.ok).map((w) => w.text), ["can"]);
eq("missed word % (6/7)", sp("Reading for fun can change a life.", "reading for fun change a life").pct, 86);
eq("numbers spoken as digits", sp("Twenty minutes a day", "20 minutes a day").pct, 100);
eq("hyphen", sp("a well-known author", "a well known author").pct, 100);
eq("percent sign", sp("at least 80% of pupils", "at least 80% of pupils").pct, 100);
eq("apostrophe", sp("England's new curriculum", "englands new curriculum").pct, 100);
eq("extra words don't lower a spoken score", sp("time to read", "um time to read now").pct, 100);
const d = ty("Time to read, just for fun.", "time too read just fun");
eq("dictation marks", { missing: d.words.filter((w) => !w.ok).map((w) => w.text), extra: d.extra, correct: d.correct, total: d.total }, { missing: ["to", "for"], extra: ["too"], correct: 4, total: 6 });
eq("dictation % = 4/(6+1)", d.pct, 57);
eq("empty attempt", ty("Time to read.", "").pct, 0);
eq("out of order", sp("one two three four", "four three two one").correct, 1);

// every archive story gives usable sentences
let total = 0;
let longest = 0;
for (const l of NEWS_2026) {
  const s = splitSentences(readingText(parseLesson(l.body)));
  if (s.length < 3) {
    bad++;
    console.log("✗ too few sentences in", l.slug, s.length);
  }
  total += s.length;
  longest = Math.max(longest, ...s.map((x) => x.split(/\s+/).length));
  // a piece that starts in lower case must be the second half of a long sentence cut at a comma
  s.forEach((x, i) => {
    if (/^[a-z]/.test(x) && !(i > 0 && /[,;:]$/.test(s[i - 1]))) {
      bad++;
      console.log("✗ bad split in", l.slug, "→", s[i - 1]?.slice(-30), "|", x.slice(0, 40));
    }
  });
}
console.log(`  ${NEWS_2026.length} stories, ${total} sentences, longest ${longest} words`);

console.log(bad ? `\n${bad} problem(s)` : "\nAll story practice checks passed.");
process.exit(bad ? 1 : 0);
