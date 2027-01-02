/**
 * Checks every course unit and review/test before it goes into the book or online.
 * Run: npx jiti scripts/course-book/check-course.ts [CODE-PREFIX]   (e.g. B2 or B2-04)
 * Errors = must fix. Warnings = look at it.
 */
import { ALL_PLANS, unitPlanOf } from "../../src/lib/course/framework";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { bookUnitTitles } from "./make-book-unit-titles";
import { IELTS_LANGUAGE, grammarRef, vocabRef } from "../../src/lib/course/ielts-language";
import { COURSE_UNITS, COURSE_CHECKS } from "../../src/lib/course/units";
import type { Exercise, CourseUnit, CourseCheck } from "../../src/lib/course/types";

const only = process.argv[2];
const errors: string[] = [];
const warns: string[] = [];
const words = (s: string) => (s.replace(/\[\[([^\]|]*)(\|[^\]]*)?\]\]/g, "$1").match(/[A-Za-zÀ-ỹ0-9]+(?:['’-][A-Za-zÀ-ỹ0-9]+)*/g) ?? []).length;

// [reading, listening, long turn, writing model max] per level
const LIMITS: Record<string, { reading: [number, number]; listening: [number, number]; longturn: [number, number] }> = {
  A1: { reading: [90, 170], listening: [90, 200], longturn: [45, 100] },
  A2: { reading: [160, 280], listening: [150, 280], longturn: [80, 140] },
  B1: { reading: [330, 500], listening: [250, 420], longturn: [140, 210] },
  B2: { reading: [550, 800], listening: [380, 600], longturn: [220, 300] },
  C1: { reading: [750, 1000], listening: [480, 700], longturn: [250, 340] },
  C2: { reading: [900, 1250], listening: [550, 800], longturn: [280, 380] },
  // IELTS listening = one full part of the real test: 620–780 words (Cambridge IELTS / IDP / British Council samples)
  I5: { reading: [650, 880], listening: [620, 780], longturn: [210, 290] },
  I7: { reading: [800, 1050], listening: [620, 780], longturn: [250, 340] },
  I8: { reading: [950, 1200], listening: [620, 800], longturn: [290, 380] },
  // Grade 10 Entrance (A2 to B1): exam passages are 180–300 words; unit texts a little longer for teaching.
  G9: { reading: [200, 380], listening: [150, 340], longturn: [80, 180] },
};

function checkEx(where: string, ex: Exercise, sourceText?: string) {
  const w = `${where} / ${ex.title}`;
  if (!ex.title || !ex.instruction) errors.push(`${w}: title and instruction needed`);
  switch (ex.kind) {
    case "choice":
      if (!ex.items.length) errors.push(`${w}: no items`);
      ex.items.forEach((it, i) => {
        if (it.options.length < 2) errors.push(`${w} #${i + 1}: fewer than 2 options`);
        if (!(it.answer >= 0 && it.answer < it.options.length)) errors.push(`${w} #${i + 1}: answer index out of range`);
        if (new Set(it.options).size !== it.options.length) errors.push(`${w} #${i + 1}: duplicate options`);
      });
      { const pos = ex.items.map((i) => i.answer); if (ex.items.length >= 4 && new Set(pos).size === 1) warns.push(`${w}: every answer is option ${"abc"[pos[0]]}`); }
      break;
    case "tfng":
      ex.items.forEach((it, i) => { if (!["TRUE", "FALSE", "NOT GIVEN", "YES", "NO"].includes(it.answer)) errors.push(`${w} #${i + 1}: bad answer ${it.answer}`); });
      break;
    case "headings":
      ex.items.forEach((it, i) => { if (!(it.answer >= 0 && it.answer < ex.headings.length)) errors.push(`${w} #${i + 1}: heading index out of range`); });
      if (ex.headings.length <= ex.items.length) errors.push(`${w}: need more headings than paragraphs`);
      break;
    case "match":
      ex.items.forEach((it, i) => { if (!(it.answer >= 0 && it.answer < ex.options.length)) errors.push(`${w} #${i + 1}: option index out of range`); });
      if (ex.options.length < 3) errors.push(`${w}: a matching list needs at least three options`);
      break;
    case "gaps":
      ex.items.forEach((s, i) => {
        const gaps = [...s.matchAll(/\[\[([^\]]+)\]\]/g)];
        if (!gaps.length) errors.push(`${w} #${i + 1}: no [[gap]] in "${s}"`);
        if (sourceText) for (const g of gaps) {
          const alts = g[1].split("|");
          if (!alts.some((a) => sourceText.toLowerCase().includes(a.toLowerCase()))) warns.push(`${w} #${i + 1}: answer "${g[1]}" not found word for word in the text`);
        }
      });
      break;
    case "open":
      ex.items.forEach((it, i) => { if (!it.q || !it.answer) errors.push(`${w} #${i + 1}: question and model answer needed`); });
      break;
  }
}

function checkUnit(u: CourseUnit) {
  const w = u.code;
  const plan = unitPlanOf(u.level, u.no);
  if (!plan) errors.push(`${w}: not in the framework`);
  else if (plan.title !== u.title) errors.push(`${w}: title "${u.title}" ≠ framework "${plan.title}"`);
  if (u.code !== `${u.level}-${String(u.no).padStart(2, "0")}`) errors.push(`${w}: code should be ${u.level}-${String(u.no).padStart(2, "0")}`);
  const lim = LIMITS[u.level];
  const rw = u.reading.paras.reduce((n, p) => n + words(p), 0);
  if (rw < lim.reading[0] || rw > lim.reading[1]) warns.push(`${w}: reading ${rw} words (aim ${lim.reading.join("–")})`);
  const lw = u.listening.script.reduce((n, [, l]) => n + words(l), 0);
  if (lw < lim.listening[0] || lw > lim.listening[1]) warns.push(`${w}: listening ${lw} words (aim ${lim.listening.join("–")})`);
  const sw = words(u.speaking.model.text);
  // Cambridge long turns: B1 Preliminary describes one photo for about a minute at B1 speed; B2 and C1 about a minute;
  // C2 about two minutes. A2 Key has no long turn: the model is a short discussion (A1 practises it at A1 level).
  const camLt: Record<string, [number, number]> = { A1: [40, 110], A2: [60, 140], B1: [90, 140], C2: [230, 300] };
  const lt: [number, number] = "exam" in u.speaking ? (camLt[u.level] ?? [120, 180]) : lim.longturn;
  if (sw < lt[0] || sw > lt[1]) warns.push(`${w}: long turn ${sw} words (aim ${lt.join("–")})`);
  for (const [sp] of u.listening.script) if (!u.listening.speakers[sp]) errors.push(`${w}: listening speaker "${sp}" not in speakers`);
  // Cambridge exam parts: the number of questions and options each handbook sets.
  const SHAPE: [RegExp, number, number][] = [
    [/^(A2 Key( style)?:? )?(A2 Key )?Reading Part 3/, 5, 3],
    [/A2 Key.*Listening Part 3/, 5, 3],
    [/A2 Key.*Listening Part 2/, 5, 0],
    [/B1 Preliminary Reading Part 3/, 5, 4],
    [/B1 Preliminary Listening Part 4/, 6, 3],
    [/B1 Preliminary Listening Part 3/, 6, 0],
  ];
  for (const t of [...u.reading.tasks, ...u.listening.tasks])
    for (const [re, n, opts] of SHAPE)
      if (re.test(t.title)) {
        const items = (t as { items?: unknown[] }).items ?? [];
        if (items.length !== n) errors.push(`${w}: ${t.title}: ${items.length} questions (the exam has ${n})`);
        if (opts) for (const it of items as { options?: string[] }[]) if (it.options?.length !== opts) errors.push(`${w}: ${t.title}: a question with ${it.options?.length} options (the exam has ${opts})`);
      }
  const readingText = u.reading.paras.join(" ");
  const listenText = u.listening.script.map(([, l]) => l).join(" ");
  u.reading.tasks.forEach((ex) => checkEx(`${w} reading`, ex, ex.kind === "gaps" ? readingText : undefined));
  u.listening.tasks.forEach((ex) => checkEx(`${w} listening`, ex, ex.kind === "gaps" ? listenText : undefined));
  u.vocab.practice.forEach((ex) => checkEx(`${w} vocab`, ex));
  u.grammar.practice.forEach((ex) => checkEx(`${w} grammar`, ex));
  u.pron.practice.forEach((ex) => checkEx(`${w} pron`, ex));
  u.review.forEach((ex) => checkEx(`${w} review`, ex));
  if (u.vocab.items.length < 8) warns.push(`${w}: only ${u.vocab.items.length} vocabulary items`);
  for (const [word] of u.vocab.items) {
    const stem = word.toLowerCase().replace(/\(.*?\)/g, "").split(/[ /]/)[0].slice(0, 5);
    if (stem && !readingText.toLowerCase().includes(stem) && !listenText.toLowerCase().includes(stem)) warns.push(`${w}: vocab "${word}" is not in the reading or listening`);
  }
  const all = [readingText, listenText, u.speaking.model.text, ...u.writing.tasks.map((t) => t.model)].join(" ");
  for (const s of u.study.sentences ?? []) if (!all.includes(s.replace(/\.$/, ""))) warns.push(`${w}: study sentence not quoted exactly: "${s}"`);
  for (const [, ex] of u.study.grammar) if (!all.includes(ex.replace(/\.$/, ""))) warns.push(`${w}: study grammar example not quoted exactly: "${ex}"`);
  for (const t of u.writing.tasks) if (!t.model.trim()) errors.push(`${w}: writing model missing`);
  if (!u.goals.length || !u.warmup.questions.length) errors.push(`${w}: goals and warm-up needed`);
  if (/[—–]{2}|\bTODO\b|lorem/i.test(JSON.stringify(u))) errors.push(`${w}: placeholder text left in`);
}

function checkCheck(c: CourseCheck) {
  const w = c.code;
  if (c.reading) c.reading.tasks.forEach((ex) => checkEx(`${w} reading`, ex, ex.kind === "gaps" ? c.reading!.paras.join(" ") : undefined));
  c.exercises.forEach((ex) => checkEx(w, ex));
  // The Grade 10 entrance paper is 40 multiple-choice questions with no writing part, so its test and mocks have none.
  const paperOnly = /^G9-(T|M\d+)$/.test(c.code) && !c.writing.prompt.trim();
  if (!paperOnly && !c.writing.model.trim()) errors.push(`${w}: writing model missing`);
  if (paperOnly && c.exercises.reduce((n, ex) => n + ex.items.length, 0) !== 40) errors.push(`${w}: the paper should have 40 questions`);
}

const units = COURSE_UNITS.filter((u) => !only || u.code.startsWith(only));
const checks = COURSE_CHECKS.filter((c) => !only || c.code.startsWith(only));
units.forEach(checkUnit);
checks.forEach(checkCheck);
const codes = [...COURSE_UNITS.map((u) => u.code), ...COURSE_CHECKS.map((c) => c.code)];
const dup = codes.filter((c, i) => codes.indexOf(c) !== i);
if (dup.length) errors.push(`duplicate codes: ${dup.join(", ")}`);
for (const L of ALL_PLANS()) {
  const have = COURSE_UNITS.filter((u) => u.level === L.code && u.no > 0).length;
  if (L.starter && !COURSE_UNITS.some((u) => u.level === L.code && u.no === 0)) errors.push(`${L.code}: no Starter unit`);
  if (!only && have !== L.units.filter((x) => x.no > 0).length) warns.push(`${L.code}: ${have} of ${L.units.filter((x) => x.no > 0).length} units`);
}
// The IELTS courses' Grammar and Vocabulary book units must exist, and the title list must match the books.
if (readFileSync(join(__dirname, "../../src/lib/course/book-unit-titles.ts"), "utf8") !== bookUnitTitles())
  errors.push("src/lib/course/book-unit-titles.ts is out of date: run ./node_modules/.bin/jiti scripts/course-book/make-book-unit-titles.ts");
for (const [lv, plan] of Object.entries(IELTS_LANGUAGE))
  for (const [k, w] of Object.entries(plan)) {
    for (const g of w.grammar) if (!grammarRef(g)) errors.push(`${lv} ${k}: no Grammar book unit ${g}`);
    for (const v of w.vocab) if (!vocabRef(v)) errors.push(`${lv} ${k}: no Vocabulary book unit ${v}`);
  }
console.log(`Checked ${units.length} units and ${checks.length} reviews/tests.`);
warns.forEach((m) => console.log("WARN  " + m));
errors.forEach((m) => console.log("ERROR " + m));
console.log(errors.length ? `${errors.length} errors` : "No errors.");
process.exit(errors.length ? 1 : 0);
