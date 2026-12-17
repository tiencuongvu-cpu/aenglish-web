/**
 * Two extra sheets for every course unit, built from the unit's own language so they always match it:
 *
 * - "Before class" (slug course-b1-03-prep): what students read and learn before the first class of the
 *   unit (goals, key words, the grammar rules, the reading text) with a short self-marking word check.
 * - "Extra practice" (slug course-b1-03-extra): more self-marking practice on the unit's words, grammar,
 *   reading and listening, for homework or for students who want more.
 *
 * Both are lesson posts (online.coursePost), so they save progress, can be set as class work and are
 * handed in like a unit. They never change a unit's own exercises, so unit progress is not affected.
 */
import { DEVELOP_CLAIMS, DEVELOP_PAIRS } from "@/lib/book/workshop/develop";
import type { Choice, CourseUnit, Exercise } from "./types";

export type Sheet = "prep" | "extra";
export const SHEET_NAME: Record<Sheet, string> = { prep: "Before class", extra: "Extra practice" };

/** A small seeded shuffle, so a sheet is the same every time it is built. */
function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}
function shuffle<T>(list: T[], seed: string): T[] {
  const r = seeded(seed);
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Forms of one word: walk, walks, walked, walking; study, studies, studied; plan, planned, planning; make, making. */
function forms(w: string): string[] {
  const out = new Set([w, `${w}s`, `${w}es`, `${w}ed`, `${w}d`, `${w}ing`, `${w}er`, `${w}ers`]);
  if (/e$/.test(w)) out.add(`${w.slice(0, -1)}ing`);
  if (/[^aeiou]y$/.test(w)) ["ies", "ied"].forEach((x) => out.add(`${w.slice(0, -1)}${x}`));
  if (/[^aeiou][aeiou][bdgklmnprt]$/.test(w)) ["ed", "ing", "er"].forEach((x) => out.add(`${w}${w.slice(-1)}${x}`));
  return [...out];
}
/** Where a word or phrase from the list appears in a sentence (in any of its forms), or null. */
export function findWord(sentence: string, word: string): { at: number; text: string } | null {
  const w = word.trim().toLowerCase();
  if (!w || /[/()…]|\bsb\b|\bsth\b|\bsomeone\b|\bsomething\b/.test(w)) return null;
  const parts = w.split(/\s+/);
  if (parts.some((p) => p.length < 2)) return null;
  const head = `(?:${forms(parts[0]).map(esc).join("|")})`;
  const rest = parts.slice(1).map((p) => `\\s+(?:${forms(p).map(esc).join("|")})`).join("");
  const m = new RegExp(`(?<![\\p{L}'-])${head}${rest}(?![\\p{L}'-])`, "iu").exec(sentence);
  return m ? { at: m.index, text: m[0] } : null;
}
/** The sentence with the word as a gap ("There is heavy [[traffic]] here."), or null. */
function gapped(sentence: string, word: string): string | null {
  const f = findWord(sentence, word);
  if (!f) return null;
  return `${sentence.slice(0, f.at)}[[${f.text}]]${sentence.slice(f.at + f.text.length)}`;
}
const clean = (s: string) => s.replace(/\s+/g, " ").trim();

/** Choose the meaning of each word (4 options, from the unit's own list). */
function meanings(u: CourseUnit, max: number, seed: string): Exercise | null {
  const items = u.vocab.items;
  if (items.length < 4) return null;
  const pick = shuffle(items, `${seed}-w`).slice(0, max);
  const qs: Choice[] = pick.map(([w, pos, m]) => {
    const others = shuffle(items.filter(([x, , y]) => x !== w && y !== m), `${seed}-${w}`).slice(0, 3).map((x) => x[2]);
    const options = shuffle([m, ...others], `${seed}-o-${w}`);
    return { q: `**${w}** (${pos})`, options, answer: options.indexOf(m) };
  });
  return { kind: "choice", title: "Word meanings", instruction: "Choose the meaning of each word from this unit.", items: qs };
}

/** Before class: goals, the key words, the grammar, the reading, and a short word check. */
export function prepBody(u: CourseUnit, table: (head: string[], rows: string[][]) => string, exercises: (list: Exercise[]) => string[]): string {
  const b: string[] = [];
  b.push(
    `## Before the first class`,
    `Read this page before your first class on Unit ${u.no}. It takes about 30 minutes. In class you will use these words and this grammar straight away, so you will understand more and speak more.`,
    `**In this unit you will**`,
    u.goals.map((g) => `- ${clean(g)}`).join("\n"),
    `**Think about these questions** (you will talk about them at the start of the class)`,
    u.warmup.questions.map((q) => `- ${clean(q)}`).join("\n"),
  );
  b.push(`## Key words to learn first`, `Learn the words below with their examples. Say each one aloud.`, u.vocab.items.map(([w, pos, m, ex]) => `${clean(w)} :: (${pos}) ${clean(m)} :: ${clean(ex)}`).join("\n"));
  const g = u.grammar;
  b.push(`## Grammar to look at: ${g.title}`, table(["Form", "Example", "Use"], g.rules));
  if (g.trap.length) b.push(`**Common mistakes**`, table(["Wrong", "Right", "Why"], g.trap.map((t) => [t.wrong, t.right, t.why])));
  b.push(`## Read the text: ${u.reading.title}`, clean(u.reading.lead), ...u.reading.paras.map(clean), `> Read it once for the main idea. Do not worry about every word: you will work on the questions together in class.`);
  const check = meanings(u, 8, `${u.code}-prep`);
  if (check) b.push(`## Check yourself`, ...exercises([{ ...check, title: "Do you know the words?", instruction: "Choose the meaning. Press Check: it marks itself, and your teacher can see that you are ready." }]));
  return b.join("\n\n");
}

/** Extra practice: the unit's words, grammar, reading and listening again, all self-marking. */
export function extraExercises(u: CourseUnit): Exercise[] {
  const out: Exercise[] = [];
  const seed = `${u.code}-extra`;
  const m = meanings(u, 12, seed);
  if (m) out.push(m);

  // Words in context: the dictionary examples with the word taken out.
  const ctx = u.vocab.items.map(([w, , , ex]) => ({ w, s: gapped(clean(ex), w) })).filter((x): x is { w: string; s: string } => !!x.s);
  if (ctx.length >= 4) {
    const list = shuffle(ctx, `${seed}-c`).slice(0, 10);
    out.push({
      kind: "gaps",
      title: "Words in context",
      instruction: `Complete each sentence with one of these words. Change the form if you need to: ${shuffle(list.map((x) => x.w), `${seed}-bank`).join(", ")}.`,
      items: list.map((x) => x.s),
    });
  }

  // Find the word in the text: a meaning, and the word from the reading.
  const words = u.vocab.items;
  const inText: { para: number; w: string; text: string; m: string }[] = [];
  for (const [w, , mean] of words) {
    for (let i = 0; i < u.reading.paras.length; i++) {
      const f = findWord(u.reading.paras[i], w);
      if (f) {
        inText.push({ para: i, w, text: f.text, m: mean });
        break;
      }
    }
  }
  if (inText.length >= 3) {
    const L = "ABCDEFGHIJKLMNOP";
    out.push({
      kind: "gaps",
      title: "Find the word in the text",
      instruction: `Find a word or phrase in the reading text of Unit ${u.no} (paragraphs A, B, C… on the unit page) that matches each meaning. Write it exactly as it is in the text.`,
      items: inText.slice(0, 8).map((x) => `Paragraph ${L[x.para]}: ${clean(x.m)} → [[${x.text}|${x.w}]]`),
    });
  }

  // Right or wrong: the grammar traps of the unit as choices.
  const traps = u.grammar.trap.filter((t) => t.wrong.trim() && t.right.trim() && t.wrong.trim() !== t.right.trim() && !/ \/ |…|\.\.\./.test(t.wrong + t.right));
  if (traps.length >= 2) {
    out.push({
      kind: "choice",
      title: `Grammar: ${u.grammar.title}`,
      instruction: "Choose the correct sentence.",
      items: traps.map((t, i) => {
        const options = shuffle([clean(t.right), clean(t.wrong)], `${seed}-t${i}`);
        return { q: "Which is correct?", options, answer: options.indexOf(clean(t.right)) };
      }),
    });
  }

  // Grammar in the unit's own sentences: the examples of the rules with the key word or words blanked.
  const study = [...u.study.grammar.map((r) => r[1]), ...(u.study.sentences ?? [])].map(clean);
  const lang = study
    .map((s) => {
      for (const [w] of words) {
        const g = gapped(s, w);
        if (g) return g;
      }
      for (const p of u.study.phrases) {
        const g = gapped(s, p);
        if (g) return g;
      }
      return null;
    })
    .filter((x): x is string => !!x);
  if (lang.length >= 2)
    out.push({ kind: "gaps", title: "Language to remember", instruction: "Complete the sentences from this unit from memory. Then check them on the unit's Language to remember page.", items: lang.slice(0, 8) });

  // Listen again: script lines with a word from the list taken out.
  const lines = u.listening.script.map(([, line]) => clean(line)).filter((l) => l.split(" ").length <= 32);
  const dict: string[] = [];
  const used = new Set<string>();
  for (const l of lines) {
    for (const [w] of words) {
      if (used.has(w)) continue;
      const g = gapped(l, w);
      if (g) {
        dict.push(g);
        used.add(w);
        break;
      }
    }
    if (dict.length >= 8) break;
  }
  if (dict.length >= 3)
    out.push({ kind: "gaps", title: "Listen again and complete", instruction: "Play the unit's recording again. Write the missing word or words you hear.", items: dict });

  // Develop and link (Academic IELTS courses): four weak/strong pairs and one claim to extend, in turn through the course.
  if (u.level.startsWith("I")) {
    const n = (Number(u.code.split("-")[1]) || 0) + (u.level === "I7" ? 3 : u.level === "I8" ? 7 : 0);
    const pairs = [0, 1, 2, 3].map((k) => DEVELOP_PAIRS[(n * 4 + k) % DEVELOP_PAIRS.length]);
    out.push({
      kind: "choice",
      title: "Develop and link",
      instruction: "Choose the version an examiner would reward: developed ideas, natural linking, no piled-up linking words.",
      items: pairs.map((p, i) => {
        const options = shuffle([p.strong, p.weak], `${seed}-d${i}`);
        return { q: "Which is better?", options, answer: options.indexOf(p.strong) };
      }),
    });
    const c = DEVELOP_CLAIMS[n % DEVELOP_CLAIMS.length];
    out.push({ kind: "open", title: "Go one level deeper", instruction: "Add a reason and a specific example to the claim (2–3 sentences). Then compare with the model.", items: [{ q: c.q, answer: c.answer }] });
  }

  // Pronunciation drill lines as a quick check of the sounds is kept in the unit; here the words go into sentences.
  return out;
}

export const sheetSlug = (code: string, sheet: Sheet) => `course-${code.toLowerCase()}-${sheet}`;
