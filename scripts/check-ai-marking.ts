/**
 * Replays stored AI examiner marks from our accuracy checks through the marking code (Aenglish marking
 * standard, src/lib/marking/standard.ts) and compares the final bands with the reference bands of each
 * calibration answer. Use it before changing how marks are combined (lean, limits, minimum band).
 * The marks come from scripts/fixtures/ai-marking-replay.json (calibration runs v5 onward, 17–24 Dec 2026);
 * the prompts themselves can only be checked by a new calibration run on the live site.
 * Run: npx jiti scripts/check-ai-marking.ts
 */
import { createJiti } from "jiti";
import path from "node:path";
import fs from "node:fs";

const jiti = createJiti(__filename, { alias: { "@": path.resolve(__dirname, "../src") } });
const { combineWritingMarks, notesProblems } = (await jiti.import("../src/lib/writing/marker")) as typeof import("../src/lib/writing/marker");
const { combineSpeakingMarks } = (await jiti.import("../src/lib/speaking/marker")) as typeof import("../src/lib/speaking/marker");
const { needThird } = (await jiti.import("../src/lib/ai/examiner")) as typeof import("../src/lib/ai/examiner");
const { resolvedWriting, resolvedSpeaking } = (await jiti.import("../src/lib/calibration/run")) as typeof import("../src/lib/calibration/run");
const { CRITERIA, taskBand } = (await jiti.import("../src/lib/writing/types")) as typeof import("../src/lib/writing/types");
const { SPEAK_CRITERIA, speakBand } = (await jiti.import("../src/lib/speaking/types")) as typeof import("../src/lib/speaking/types");

type Row = { run: string; kind: "writing" | "speaking"; sample: string; marks: { model: string; bands: Record<string, number>; errors?: { gra: number; lex: number } }[] };
const rows = JSON.parse(fs.readFileSync(path.join(__dirname, "fixtures/ai-marking-replay.json"), "utf8")) as Row[];
// Calibration answers rewritten after these marks were stored (24 Dec 2026, examiner review): their old
// marks belong to the old texts, so they are left out of the replay; the live calibration measures them.
const REVISED = new Set(["w2-band8", "w1-band8", "w1-band7", "s-band6", "s-band8"]);
// Runs from v11 on marked the rewritten texts, so their marks are kept.
const oldText = (r: Row) => REVISED.has(r.sample) && !/-v1\d-/.test(r.run);
const writing = new Map(resolvedWriting().map((w) => [w.id, w]));
const speaking = new Map(resolvedSpeaking().map((s) => [s.id, s]));

const problems: string[] = [];
const ok = (cond: boolean, msg: string) => cond || problems.push(msg);

type Stat = { n: number; exact: number; half: number; abs: number; bias: number; crit: number; critN: number; zero: number };
const blank = (): Stat => ({ n: 0, exact: 0, half: 0, abs: 0, bias: 0, crit: 0, critN: 0, zero: 0 });

function replay(env: Record<string, string | undefined>) {
  const saved = { WRITING_LEAN: process.env.WRITING_LEAN, SPEAKING_LEAN: process.env.SPEAKING_LEAN };
  Object.assign(process.env, env);
  for (const k of Object.keys(env)) if (env[k] === undefined) delete process.env[k];
  const out = { writing: blank(), speaking: blank(), pair: blank(), solo: blank(), misses: [] as string[] };
  for (const r of rows) {
    if (oldText(r)) continue;
    const add = (s: Stat, given: number, want: number, bands: Record<string, number>, ref: Record<string, number>, keys: readonly string[], list = true) => {
      const d = given - want;
      s.n++;
      s.exact += d === 0 ? 1 : 0;
      s.half += Math.abs(d) <= 0.5 ? 1 : 0;
      s.abs += Math.abs(d);
      s.bias += d;
      for (const k of keys) {
        s.critN++;
        s.crit += bands[k] === ref[k] ? 1 : 0;
        s.zero += bands[k] === 0 ? 1 : 0;
      }
      if (list && Math.abs(d) >= 1) out.misses.push(`${r.kind} ${r.sample} (${r.run.slice(11)}): ${given} for ${want}`);
    };
    if (r.kind === "writing") {
      const w = writing.get(r.sample);
      if (!w) continue;
      const marks = r.marks.map((m) => ({ model: m.model, bands: m.bands as Record<(typeof CRITERIA)[number], number>, errors: m.errors ?? { gra: 0, lex: 0 } }));
      const third = marks.length === 3 && needThird(CRITERIA, marks[0].bands, marks[1].bands, (x) => taskBand(x)!);
      const res = combineWritingMarks(third ? marks : marks.slice(0, 2), w.text, r.sample.startsWith("w1") ? 1 : 2);
      ok(res.overall === taskBand(res.bands), `Writing ${r.sample}: overall ${res.overall} does not match the criteria shown`);
      add(out.writing, res.overall, taskBand(w.intended)!, res.bands, w.intended, CRITERIA);
      if (marks.length > 1) add(out.pair, res.overall, taskBand(w.intended)!, res.bands, w.intended, CRITERIA, false);
      // The main Groq model often marks alone when Gemini is busy: every stored mark of it, as if it were the only one.
      for (const m of marks.filter((x) => /gpt-oss-120b/.test(x.model))) {
        const alone = combineWritingMarks([m], w.text, r.sample.startsWith("w1") ? 1 : 2);
        add(out.solo, alone.overall, taskBand(w.intended)!, alone.bands, w.intended, CRITERIA, false);
      }
    } else {
      const s = speaking.get(r.sample);
      if (!s) continue;
      const marks = r.marks.map((m) => ({ model: m.model, bands: m.bands as Record<(typeof SPEAK_CRITERIA)[number], number> }));
      const third = marks.length === 3 && needThird(SPEAK_CRITERIA, marks[0].bands, marks[1].bands, (x) => speakBand(x)!);
      const res = combineSpeakingMarks(third ? marks : marks.slice(0, 2), s.answers);
      ok(res.overall === speakBand(res.bands), `Speaking ${r.sample}: overall ${res.overall} does not match the criteria shown`);
      add(out.speaking, res.overall, speakBand(s.intended)!, res.bands, s.intended, SPEAK_CRITERIA);
    }
  }
  Object.assign(process.env, saved);
  for (const k of Object.keys(saved) as (keyof typeof saved)[]) if (saved[k] === undefined) delete process.env[k];
  return out;
}

const pct = (a: number, n: number) => `${Math.round((a / Math.max(1, n)) * 100)}%`;
const line = (name: string, s: Stat) =>
  `${name.padEnd(34)} ${String(s.n).padStart(3)} answers · exact ${pct(s.exact, s.n).padStart(4)} · within 0.5 ${pct(s.half, s.n).padStart(4)} · average miss ${(s.abs / Math.max(1, s.n)).toFixed(2)} · bias ${(s.bias / Math.max(1, s.n) >= 0 ? "+" : "") + (s.bias / Math.max(1, s.n)).toFixed(2)} · criteria exact ${pct(s.crit, s.critN)}`;

const plain = replay({ WRITING_LEAN: "0", SPEAKING_LEAN: "0" });
const now = replay({ WRITING_LEAN: undefined, SPEAKING_LEAN: undefined });
console.log("Replay of stored AI examiner marks (calibration v5 onward):");
console.log(line("Writing, examiners as they mark", plain.writing));
console.log(line("Writing, Aenglish standard", now.writing));
console.log(line("  two or three examiners", now.pair));
console.log(line("  main model marking alone", now.solo));
console.log(line("Speaking, examiners as they mark", plain.speaking));
console.log(line("Speaking, Aenglish standard", now.speaking));
if (now.misses.length) console.log(`A band or more out (${now.misses.length}):\n  ${now.misses.join("\n  ")}`);

ok(now.writing.n >= 40 && now.speaking.n >= 15, "too few stored marks were replayed (missing calibration answers?)");
ok(now.writing.zero === 0 && now.speaking.zero === 0, "a real attempt was given Band 0");
// One examiner alone is less exact than two (about 7 in 10 within half a band), so it is held to its own limit.
ok(now.pair.half / now.pair.n >= 0.8, "Writing, two or three examiners: under 80% of answers within half a band");
ok(now.solo.half / now.solo.n >= 0.65 && Math.abs(now.solo.bias / now.solo.n) <= 0.25, "Writing, one examiner: under 65% within half a band, or a bias above a quarter band");
ok(now.speaking.half / now.speaking.n >= 0.8, "Speaking: under 80% of answers within half a band");
ok(Math.abs(now.writing.bias / now.writing.n) <= 0.25 && Math.abs(now.speaking.bias / now.speaking.n) <= 0.25, "average bias above a quarter band");

// Fixed rules from the standard.
const one = { ta: 6, cc: 6, lr: 6, gra: 6 };
const short = combineWritingMarks([{ model: "x", bands: one, errors: { gra: 0, lex: 0 } }], "I agree. Typing is good and handwriting is old.");
ok(short.overall === 1 && CRITERIA.every((k) => short.bands[k] === 1), "1–20 written words must be Band 1");
const zero = combineWritingMarks([{ model: "x", bands: { ta: 0, cc: 0, lr: 0, gra: 0 }, errors: { gra: 0, lex: 0 } }], "word ".repeat(80));
ok(zero.overall >= 1 && CRITERIA.every((k) => zero.bands[k] >= 1), "a written attempt must keep at least Band 1");
const empty = combineWritingMarks([{ model: "x", bands: { ta: 0, cc: 0, lr: 0, gra: 0 }, errors: { gra: 0, lex: 0 } }], "");
ok(empty.overall === 0, "no attempt must stay Band 0");

// The student's report of 31 Dec 2026: one examiner, 8 on all four criteria, must be 8.0 (it was 7.5).
const four8 = { ta: 8, cc: 8, lr: 8, gra: 8 };
const eights = combineWritingMarks([{ model: "groq:openai/gpt-oss-120b", bands: four8, errors: { gra: 1, lex: 3 } }], "word ".repeat(290), 2);
ok(eights.overall === 8 && CRITERIA.every((k) => eights.bands[k] === 8), "8, 8, 8, 8 must be Band 8.0");

// The correction standard: thorough notes pass, thin notes are rejected (the next model or remark.ts writes them again).
const b6 = { ta: 6, cc: 5, lr: 5, gra: 5 };
const crit = { band: 6, strengths: ["Clear position: \"I agree\""], weaknesses: ["Ideas not extended: \"it is good\""], next_step: "Explain each idea with a reason and an example.", evidence: [] };
const full = {
  summary: "A Band 5.5 essay.",
  criteria: { ta: crit, cc: crit, lr: crit, gra: crit },
  paragraphs: [{ paragraph: 1, main_idea: "intro", comment: "Clear." }],
  corrections: [1, 2, 3].map((i) => ({ original: `he go ${i}`, better: `he goes ${i}`, why: "Third person singular takes -s.", criterion: "gra" as const })),
  band9_rewrite: { original: "x", rewrite: "y", what_changed: "z" },
  band9_gap: [1, 2, 3].map(() => ({ criterion: "ta" as const, now: "a", band9: "b", why: "c", how: "d", before: "e", after: "f" })),
  action_plan: ["a", "b", "c"],
};
ok(notesProblems(full as never, b6, 4).length === 0, "thorough notes must pass the correction standard");
const thin = { ...full, criteria: { ta: { ...crit, strengths: [], weaknesses: [] }, cc: crit, lr: crit, gra: crit }, corrections: [], band9_gap: [], band9_rewrite: { original: "", rewrite: "", what_changed: "" } };
ok(notesProblems(thin as never, b6, 4).length >= 3, "thin notes must be rejected by the correction standard");

if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log("\nAI marking replay OK.");
