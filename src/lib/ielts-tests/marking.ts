/**
 * Marking for the Reading and Listening tests: answer keys, the client-safe copy of a test
 * (no answers), checking answers and the raw-score-to-band tables.
 */
import type { Answers, GapAnswer, MarkedQuestion, QGroup, Section, Test } from "./types";
import { gapAnswerOk, norm } from "./answer-rules";

export { norm };

export const TYPE_LABEL: Record<string, string> = {
  tfng: "True / False / Not Given",
  ynng: "Yes / No / Not Given",
  mcq: "Multiple choice",
  multi: "Multiple choice (more than one answer)",
  match: "Matching",
  map: "Map and plan labelling",
  headings: "Matching headings",
  gap: "Completion",
  short: "Short answer",
  diagram: "Diagram labelling",
  flow: "Flow-chart completion",
  table: "Table completion",
};

/**
 * The real IELTS name of one completion question, from how its line is written: a group with a
 * diagram is diagram labelling, "> " lines are a flow chart, "| " rows a table, and a line that asks a
 * question ending in "?" before the gap is a short-answer question. Anything else stays "gap"
 * (note, form, summary or sentence completion), the key older saved results use too.
 */
export function gapTypeOf(g: Extract<QGroup, { kind: "gap" }>, n: number): string {
  if (g.diagram) return "diagram";
  const line = g.lines.find((l) => l.includes(`{${n}}`));
  if (!line) return "gap";
  if (line.startsWith("|")) return "table";
  if (line.startsWith("> ")) return "flow";
  // A currency sign printed before the box ("How much is a ticket? £{4}") still makes it a short-answer question.
  const before = line.slice(0, line.indexOf(`{${n}}`)).trim().replace(/\s*[£$€]$/, "");
  if (before.endsWith("?")) return "short";
  return "gap";
}

/** The question type used in reports and practice for each question of a group. */
export function questionTypesOf(g: QGroup): { n: number; type: string }[] {
  switch (g.kind) {
    case "gap":
      return numbersOf(g).map((n) => ({ n, type: gapTypeOf(g, n) }));
    case "match":
      return g.items.map((i) => ({ n: i.n, type: g.plan ? "map" : "match" }));
    case "multi":
      return g.ns.map((n) => ({ n, type: "multi" }));
    default:
      return g.items.map((i) => ({ n: i.n, type: g.kind }));
  }
}

/** `type` decides how an answer is marked; `qtype` is the question type shown in reports (it differs only for completion). */
type Key = { n: number; type: string; qtype?: string; accept: string[]; shown: string; why: string; quote?: string; para?: string; trap?: string; tip?: string; where: number; set?: string; setAnswers?: string[]; limit?: string };

export function numbersOf(g: QGroup): number[] {
  switch (g.kind) {
    case "multi":
      return g.ns;
    case "gap":
      return Object.keys(g.answers).map(Number).sort((a, b) => a - b);
    default:
      return g.items.map((i) => i.n);
  }
}

export function sectionLabel(s: Section) {
  if (s.label) return s.label;
  const ns = numbersOf(s.group);
  return ns.length > 1 ? `Questions ${ns[0]}–${ns[ns.length - 1]}` : `Question ${ns[0]}`;
}

export function sectionsOf(t: Test): { where: number; section: Section }[] {
  return t.skill === "reading" ? t.passages.flatMap((p, i) => p.sections.map((section) => ({ where: i + 1, section }))) : t.parts.flatMap((p, i) => p.sections.map((section) => ({ where: i + 1, section })));
}

/** The answer key, question by question. */
export function keyOf(t: Test): Key[] {
  const out: Key[] = [];
  for (const { where, section } of sectionsOf(t)) {
    const g = section.group;
    switch (g.kind) {
      case "tfng":
      case "ynng":
      case "mcq":
      case "match":
      case "headings":
        for (const i of g.items) out.push({ n: i.n, type: g.kind === "match" && g.plan ? "map" : g.kind, accept: [i.answer], shown: i.answer, why: i.why, quote: i.quote, para: i.para, trap: i.trap, tip: i.tip, where });
        break;
      case "multi":
        g.ns.forEach((n) => out.push({ n, type: "multi", accept: g.answer, shown: g.answer.join(", "), why: g.why, quote: g.quote, para: g.para, trap: g.trap, tip: g.tip, where, set: g.ns.join("-"), setAnswers: g.answer }));
        break;
      case "gap":
        for (const [n, a] of Object.entries(g.answers) as [string, GapAnswer][]) out.push({ n: Number(n), type: "gap", qtype: gapTypeOf(g, Number(n)), accept: a.a, shown: a.a[0], why: a.why, quote: a.quote, para: a.para, trap: a.trap, tip: a.tip, where, limit: g.limit });
        break;
    }
  }
  return out.sort((a, b) => a.n - b.n);
}

/** A copy of the test with every answer, explanation and quote removed, for the browser. */
export function publicTest<T extends Test>(t: T): T {
  const clean = (s: Section): Section => {
    const g = s.group;
    let group: QGroup;
    switch (g.kind) {
      case "tfng":
      case "ynng":
        group = { kind: g.kind, items: g.items.map((i) => ({ n: i.n, text: i.text, answer: "TRUE" as const, why: "" })) };
        break;
      case "mcq":
        group = { kind: "mcq", items: g.items.map((i) => ({ n: i.n, text: i.text, options: i.options, answer: "", why: "" })) };
        break;
      case "multi":
        group = { kind: "multi", ns: g.ns, text: g.text, options: g.options, answer: [], why: "" };
        break;
      case "match":
        group = { kind: "match", prompt: g.prompt, options: g.options, reuse: g.reuse, plan: g.plan, items: g.items.map((i) => ({ n: i.n, text: i.text, answer: "", why: "" })) };
        break;
      case "headings":
        group = { kind: "headings", options: g.options, items: g.items.map((i) => ({ n: i.n, text: i.text, answer: "", why: "" })) };
        break;
      case "gap":
        group = { kind: "gap", limit: g.limit, title: g.title, lines: g.lines, diagram: g.diagram, answers: Object.fromEntries(Object.keys(g.answers).map((n) => [n, { a: [], why: "" }])) };
        break;
    }
    return { ...s, group };
  };
  if (t.skill === "reading") return { ...t, passages: t.passages.map((p) => ({ ...p, sections: p.sections.map(clean) })) } as T;
  // The listening script is not sent before marking either: students hear it, then read it afterwards.
  return { ...t, parts: t.parts.map((p) => ({ ...p, script: [], sections: p.sections.map(clean) })) } as T;
}

const tfMap: Record<string, string> = { t: "TRUE", true: "TRUE", f: "FALSE", false: "FALSE", ng: "NOT GIVEN", "not given": "NOT GIVEN", y: "YES", yes: "YES", n: "NO", no: "NO" };

export function markTest(t: Test, answers: Answers): { score: number; total: number; band: number; questions: MarkedQuestion[]; byType: Record<string, { right: number; total: number }> } {
  const key = keyOf(t);
  const used = new Map<string, Set<string>>();
  const questions: MarkedQuestion[] = key.map((k) => {
    const raw = String(answers[k.n] ?? "").trim();
    let correct = false;
    if (k.type === "tfng" || k.type === "ynng") correct = (tfMap[raw.toLowerCase().replace(/\s+/g, " ")] ?? raw.toUpperCase()) === k.accept[0];
    else if (k.type === "gap") correct = gapAnswerOk(raw, k.accept, k.limit);
    else if (k.type === "multi") {
      // Each correct letter scores once, whatever box it is in.
      const letter = raw.toUpperCase();
      const seen = used.get(k.set!) ?? new Set<string>();
      correct = !!letter && (k.setAnswers ?? []).includes(letter) && !seen.has(letter);
      if (correct) seen.add(letter);
      used.set(k.set!, seen);
    } else correct = raw.toLowerCase() === k.accept[0].toLowerCase();
    return { n: k.n, type: k.qtype ?? k.type, given: raw, correct, answer: k.shown, why: k.why, quote: k.quote, para: k.para, trap: k.trap, tip: k.tip, where: k.where };
  });
  const score = questions.filter((q) => q.correct).length;
  const byType: Record<string, { right: number; total: number }> = {};
  for (const q of questions) {
    const b = (byType[q.type] ??= { right: 0, total: 0 });
    b.total++;
    if (q.correct) b.right++;
  }
  return { score, total: questions.length, band: bandFor(t.skill, score, questions.length), questions, byType };
}

/** Raw score (out of 40) to band, using the usual published conversion for Listening and Academic Reading. */
const LISTENING: [number, number][] = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1]];
const READING: [number, number][] = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1]];

export function bandFor(skill: "reading" | "listening", score: number, total = 40) {
  const s = total === 40 ? score : Math.round((score / Math.max(total, 1)) * 40);
  for (const [min, band] of skill === "listening" ? LISTENING : READING) if (s >= min) return band;
  return 0;
}

/** One passage (Reading) or one part (Listening) of a test, for practice by question type. idx starts at 0. */
export function sliceTest<T extends Test>(t: T, idx: number): T | undefined {
  if (t.skill === "reading") return t.passages[idx] ? ({ ...t, passages: [t.passages[idx]] } as T) : undefined;
  return t.parts[idx] ? ({ ...t, parts: [t.parts[idx]] } as T) : undefined;
}
