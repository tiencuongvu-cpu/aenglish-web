/**
 * Aenglish Core English online: every unit, review and test becomes a lesson body in the lesson
 * format (src/lib/lesson.ts), so the course uses the same quizzes, gap fills, writing boxes,
 * marking (/api/progress) and class hand-in as Library lessons. Slugs: "course-b1-03", "course-b1-r1", "course-b1-t".
 * Vietnamese notes are for the printed book only and are left out here (owner's choice, Dec 2026).
 */
import { task1Drawing } from "./task1-visuals";
import { extraExercises, prepBody, SHEET_NAME, sheetSlug, type Sheet } from "./practice";
import fs from "node:fs";
import path from "node:path";
import type { Post } from "@/lib/posts";
import { EXAM10_MOCKS } from "./framework-exam10";
import { lastUnitOf, planOf, secondHalfOf } from "./framework";
import { languageOf, refList } from "./ielts-language";
import { isExamLevel, numberedThrough, numberedTitle, startsOf } from "./numbering";
import { CAMBRIDGE_TIMES, collabFoot } from "./cambridge";
import { isCambridge, unitLabel, type CambridgeSpeaking, type CourseCheck, type CourseUnit, type Exercise, type Level } from "./types";
import { COURSE_CHECKS, COURSE_UNITS } from "./units";

/** Core English levels. The Academic IELTS courses (I5 = Band 5–7, I7 = Band 7–8, I8 = Band 8+) share the same pipeline. */
export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const IELTS_LEVELS: Level[] = ["I5", "I7", "I8"];
/** Exam courses: G9 = Grade 10 Entrance English (the Hà Nội Grade 10 entrance exam, framework-exam10.ts). */
export const EXAM_LEVELS: Level[] = ["G9"];
export const ALL_LEVELS: Level[] = [...LEVELS, ...IELTS_LEVELS, ...EXAM_LEVELS];
export const COURSE_NAME = "Aenglish Core English";
export const IELTS_COURSE_NAME = "Aenglish Academic IELTS";
export const EXAM10_COURSE_NAME = "Aenglish Exam English";
export const isIeltsLevel = (lv: string) => /^I[578]$/i.test(lv);
export { isExamLevel };
export const courseNameOf = (lv: string) => (isIeltsLevel(lv) ? IELTS_COURSE_NAME : isExamLevel(lv) ? EXAM10_COURSE_NAME : COURSE_NAME);
/** "B1 Intermediate", "Band 7–8", "Grade 10 Entrance". */
export const levelLabel = (lv: string) => {
  const p = planOf(lv);
  return isIeltsLevel(lv) || isExamLevel(lv) ? (p?.name ?? lv) : `${lv.toUpperCase()} ${p?.name ?? ""}`.trim();
};

export { unitLabel };
export const unitSlug = (code: string) => `course-${code.toLowerCase()}`;
export const isCourseSlug = (slug: string) => /^course-([abc][12]|i[578])-(\d\d(-(prep|extra))?|r[12]|t)$/.test(slug) || /^course-g9-(\d\d(-(prep|extra))?|r[12]|t|m([1-9]|1\d|20))$/.test(slug);
/** "course-b1-03-prep" -> the unit code and the sheet ("Before class" or "Extra practice"), or null for a unit, review or test. */
export const sheetOf = (slugOrCode: string): { code: string; sheet: Sheet } | null => {
  const m = /((?:[abc][12]|i[578]|g9)-\d\d)-(prep|extra)$/i.exec(slugOrCode);
  return m ? { code: m[1].toUpperCase(), sheet: m[2].toLowerCase() as Sheet } : null;
};
export const levelOfCode = (code: string) => code.slice(0, 2).toUpperCase() as Level;
export const coursePath = (code: string) => `/course/${code.slice(0, 2).toLowerCase()}/${code.toLowerCase()}`;
export const isLevel = (s: string): s is Level => (ALL_LEVELS as string[]).includes(s);

/** Everything in one level's book, in book order: (IELTS and Grade 10: the Starter unit,) units 1–6, Review 1, units 7–12 (C2: 7–14), Review 2, the test
 *  (Grade 10 Entrance: then the 20 mock exams). */
export type BookItem = { code: string; kind: "unit" | "review" | "test" | "mock"; no?: number; title: string; theme: string; grammar?: string; ielts?: string; ready: boolean };

export function levelItems(level: Level): BookItem[] {
  const plan = planOf(level);
  if (!plan) return [];
  const unit = (no: number): BookItem => {
    const p = no === 0 ? plan.starter! : plan.units.find((u) => u.no === no)!;
    const code = `${level}-${String(no).padStart(2, "0")}`;
    return { code, kind: "unit", no, title: p.title, theme: p.theme, grammar: p.grammar, ielts: p.ielts, ready: COURSE_UNITS.some((u) => u.code === code) };
  };
  const check = (code: string, kind: "review" | "test" | "mock", title: string, theme: string): BookItem => {
    const c = COURSE_CHECKS.find((x) => x.code === code);
    return { code, kind, title: c?.title ?? title, theme: c?.covers ?? theme, ready: !!c };
  };
  return [
    ...(plan.starter ? [unit(0)] : []),
    ...[1, 2, 3, 4, 5, 6].map(unit),
    check(`${level}-R1`, "review", "Review 1: Units 1–6", "Units 1–6"),
    ...secondHalfOf(level).map(unit),
    check(`${level}-R2`, "review", `Review 2: Units 7–${lastUnitOf(level)}`, `Units 7–${lastUnitOf(level)}`),
    check(`${level}-T`, "test", isIeltsLevel(level) || isExamLevel(level) ? "End-of-course test" : "End-of-level test", `Units 1–${lastUnitOf(level)}`),
    ...(isExamLevel(level) ? Array.from({ length: EXAM10_MOCKS }, (_, i) => i + 1).map((n) => check(`${level}-M${n}`, "mock", `Mock exam ${n}`, "The whole paper")) : []),
  ];
}

export const findUnit = (code: string) => COURSE_UNITS.find((u) => u.code.toLowerCase() === code.toLowerCase()) ?? null;
export const findCheck = (code: string) => COURSE_CHECKS.find((c) => c.code.toLowerCase() === code.toLowerCase()) ?? null;

/** The recording of a unit's listening, if it has been made (private/course-audio/b1-03.mp3, played through the /course-audio route). Checked at build time. */
export function audioSrc(code: string): string | null {
  const file = `${code.toLowerCase()}.mp3`;
  try {
    return fs.existsSync(path.join(process.cwd(), "private", "course-audio", file)) ? `/course-audio/${file}` : null;
  } catch {
    return null;
  }
}

// ---------- unit -> lesson body ----------

const L = "ABCDEFGHIJ";
const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
const one = (s: string) => s.replace(/\s*\n+\s*/g, " ").trim();
const cell = (s: string) => one(s).replace(/\|/g, "/");
const table = (head: string[], rows: string[][]) => [`| ${head.map(cell).join(" | ")} |`, ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`)].join("\n");
const bullets = (items: string[]) => items.map((i) => `- ${one(i)}`).join("\n");

/** paper: an exam paper (Grade 10 Entrance), where each question keeps its number on the page (Question 9, not 1). */
function exercise(ex: Exercise, n: number, start?: number, paper = false): string[] {
  const head = paper && start ? `**${one(numberedTitle(start, ex)).replace(/^\d+\.\s+/, "")}** ${one(ex.instruction)}` : `**${n}. ${one(numberedTitle(start, ex))}** ${one(ex.instruction)}`;
  switch (ex.kind) {
    case "choice": {
      const passage = ex.passage ? [...(ex.passage.title ? [`**${one(ex.passage.title)}**`] : []), ...ex.passage.paras.map(one)] : [];
      const q = (it: { q: string }, i: number) => (paper && start ? `? #${start + i} ${one(it.q)}`.trimEnd() : `? ${one(it.q) || `Question ${i + 1}`}`);
      return [head, ...passage, ...ex.items.map((it, i) => [q(it, i), ...it.options.map((o, k) => `(${k === it.answer ? "x" : " "}) ${one(o)}`)].join("\n"))];
    }
    case "tfng": {
      const yes = ex.items.some((i) => i.answer === "YES" || i.answer === "NO");
      const ng = ex.items.some((i) => i.answer === "NOT GIVEN") || /not given/i.test(`${ex.title} ${ex.instruction}`);
      const opts = yes ? ["YES", "NO", "NOT GIVEN"] : ng ? ["TRUE", "FALSE", "NOT GIVEN"] : ["TRUE", "FALSE"];
      return [head, ...ex.items.map((it) => [`? ${one(it.q)}`, ...opts.map((o) => `(${o === it.answer ? "x" : " "}) ${o}`)].join("\n"))];
    }
    case "headings":
      return [
        head,
        bullets(ex.headings.map((h, i) => `**${ROMAN[i] ?? i + 1}** ${h}`)),
        ...ex.items.map((it) => [`? ${/^paragraph /i.test(it.para) ? it.para : `Paragraph ${it.para}`}`, ...ex.headings.map((h, i) => `(${i === it.answer ? "x" : " "}) ${ROMAN[i] ?? i + 1}. ${one(h)}`)].join("\n")),
      ];
    case "match":
      return [
        head,
        bullets(ex.options.map((o, i) => `**${L[i]}** ${o}`)),
        ...ex.items.map((it) => [`? ${one(it.q)}`, ...ex.options.map((o, i) => `(${i === it.answer ? "x" : " "}) ${L[i]}. ${one(o)}`)].join("\n")),
      ];
    case "gaps": {
      // The task's word limit, as the exam writes it, so the online marking follows it as the real test does.
      const limit = gapLimitOf(ex.instruction);
      return [head, [...(limit ? [`_~ ${limit}`] : []), ...ex.items.map((s) => `_ ${one(s)}`)].join("\n")];
    }
    case "open":
      return [
        head,
        bullets(ex.items.map((it, i) => `${i + 1}. ${it.q}`)),
        [`+ Show the answers`, ...ex.items.map((it, i) => `${i + 1}. ${one(it.answer)}`)].join("\n"),
      ];
  }
}

/** "Write NO MORE THAN TWO WORDS AND/OR A NUMBER." -> that limit; exam-style limits in capitals only
 * ("Use one or two words" in a grammar exercise is guidance, not a marking rule). */
export function gapLimitOf(instruction: string): string | undefined {
  const m = instruction.match(/\b(ONE WORD ONLY|ONE WORD AND\/OR A NUMBER|NO MORE THAN (?:ONE|TWO|THREE|FOUR) WORDS?(?: AND\/OR A NUMBER)?|ONE [Ww]ORD)\b/);
  return m ? m[1].toUpperCase() : undefined;
}

/** through: number the questions straight through the section, as the IELTS test does (Questions 1–6, 7–10). */
function exercises(list: Exercise[], through = false, paper = false): string[] {
  const starts = startsOf(list);
  return list.flatMap((ex, i) => exercise(ex, i + 1, through || paper ? starts[i] : undefined, paper));
}

const lettered = (paras: string[]) => paras.map((p) => one(p));

/** The unit as a lesson body. The reading text comes first (lettered A, B, C… on the page), then the nine parts. */
export function unitToLessonBody(u: CourseUnit): string {
  const b: string[] = [];
  b.push(...lettered(u.reading.paras));

  b.push(`## Reading questions`, ...exercises(u.reading.tasks, numberedThrough(u.level)));

  b.push(`## Vocabulary`, u.vocab.items.map(([w, pos, m, ex]) => `${one(w)} :: (${pos}) ${one(m)} :: ${one(ex)}`).join("\n"), ...exercises(u.vocab.practice));

  const g = u.grammar;
  b.push(`## Grammar: ${g.title}`, `> **Notice.** ${one(g.notice)}`, table(["Form", "Example", "Use"], g.rules));
  if (g.signals) b.push(table(g.signals.head, g.signals.rows));
  if (g.trap.length) b.push(`**Watch out**`, table(["Wrong", "Right", "Why"], g.trap.map((t) => [t.wrong, t.right, t.why])));
  b.push(...exercises(g.practice));

  const l = u.listening;
  const src = audioSrc(u.code);
  b.push(`## Listening: ${l.title}`, one(l.context));
  b.push(src ? `@audio ${src}` : `> The recording for this unit is coming soon. For now, read the script below with a partner, then answer the questions.`);
  b.push(...exercises(l.tasks, numberedThrough(u.level)));
  b.push([`+ Show the script`, ...l.script.map(([s, line]) => `**${one(s)}:** ${one(line)}`)].join("\n"));

  const p = u.pron;
  b.push(`## Pronunciation: ${p.title}`, ...p.explain.map(one), `**Say these aloud.**`, bullets(p.drill), ...exercises(p.practice));

  const s = u.speaking;
  if (isCambridge(s)) b.push(...cambridgeSpeaking(s));
  else if (isExamLevel(u.level))
    b.push(
      `## Speaking practice`,
      `> The exam has no speaking paper, but saying the words and grammar aloud is the fastest way to remember them.`,
      `**Answer the questions.** Give a reason or an example each time.`,
      bullets(s.part1),
      `**One-minute talk.** ${one(s.card.cue)} You should say:`,
      bullets(s.card.points),
      one(s.card.explain),
      `> Make notes for one minute, then talk for one minute. Record yourself on your phone and listen back.`,
      [`+ Show the model answer (${s.model.band})`, ...s.model.text.split(/\n+/).map(one).filter(Boolean)].join("\n"),
      `**Discuss these questions.**`,
      bullets(s.part3),
      `**Useful phrases**`,
      bullets(s.phrases),
    );
  else
    b.push(
      `## Speaking`,
      `**Part 1.** Answer the questions. Give a reason or an example each time.`,
      bullets(s.part1),
      `**Part 2.** ${one(s.card.cue)} You should say:`,
      bullets(s.card.points),
      one(s.card.explain),
      `> You have one minute to make notes. Then talk for one to two minutes. Record yourself on your phone and listen back.`,
      [`+ Show the model answer (${s.model.band})`, ...s.model.text.split(/\n+/).map(one).filter(Boolean)].join("\n"),
      `**Part 3.** Discuss these questions.`,
      bullets(s.part3),
      `**Useful phrases**`,
      bullets(s.phrases),
    );
  const lang = languageOf(u.level, u.no);
  if (lang) b.push(`> **Speaking target this week:** ${lang.speaking}.`);

  u.writing.tasks.forEach((t, ti) => {
    const label = t.label.replace(/^Writing\s*\d*\s*·\s*/i, "");
    const drawn = task1Drawing(u.code, ti, t);
    b.push(`## Write: ${label}`, ...(drawn?.prompt ?? t.prompt).split(/\n\s*\n/).map(one));
    if (t.notes) b.push(t.notes.map((n, k) => `${k + 1}. ${one(n)}`).join("\n"));
    if (t.opinions) b.push(`Some opinions expressed in the discussion:`, bullets(t.opinions.map((o) => `*“${one(o)}”*`)));
    t.texts?.forEach((x) => b.push(`**${one(x.title)}**`, `> ${one(x.text)}`));
    if (t.instruction) b.push(...t.instruction.split(/\n\s*\n/).map(one));
    if (drawn) b.push(...drawn.visuals.map((v) => `@visual ${JSON.stringify(v)}`));
    else if (t.table) b.push(`**${one(t.table.caption)}**`, table(t.table.head, t.table.rows));
    b.push(`Write ${t.target}.`, ...(lang && ti === 0 ? [`> **Language target this week:** ${lang.writing}. Your teacher and the AI check it when they mark your writing.`] : []), `**Plan**`, bullets(t.plan.map((r) => `**${r.role}:** ${r.idea}${r.develop.length ? ` (${r.develop.join("; ")})` : ""}`)));
    if (t.trap) b.push(`> ${one(t.trap)}`);
    b.push(`## Model answer: ${label}`, [`+ Show the model answer`, ...t.model.split(/\n+/).map(one).filter(Boolean)].join("\n"));
  });

  const st = u.study;
  b.push(`## Language to remember`, table(["Grammar", "From this unit", "Why it works"], st.grammar));
  if (st.vocab.length) b.push(`**Words**`, bullets(st.vocab.map(([w, m]) => `**${w}**: ${m}`)));
  if (st.phrases.length) b.push(`**Useful phrases**`, bullets(st.phrases));
  if (st.sentences?.length) b.push(`**Learn these sentences by heart**`, bullets(st.sentences));

  if (lang)
    b.push(
      `## Grammar and Vocabulary books this week`,
      `Read these units of the Academic IELTS Grammar and Vocabulary books and do their practice. The answers are in the key at the end of each chapter. Use them in your Writing this week.`,
      `**Grammar book**`,
      bullets(refList(lang.grammar, "grammar")),
      `**Vocabulary book**`,
      bullets(refList(lang.vocab, "vocab")),
    );
  if (isExamLevel(u.level)) b.push(`## Exam practice`, `> These questions are in the format of the Grade 10 entrance exam, numbered as on the paper. Press Check after each part, then read why each answer is right.`, ...exercises(u.review, true, true), ...examKey(u.review));
  else b.push(`## Unit review`, ...exercises(u.review));
  return b.join("\n\n");
}

const PIC = "ABCDEFG";

/** Cambridge English Speaking (A2 Key, B1 Preliminary, B2 First, C1 Advanced, C2 Proficiency) in the order of the test. */
function cambridgeSpeaking(s: CambridgeSpeaking): string[] {
  const t = CAMBRIDGE_TIMES[s.exam];
  const pics = bullets(s.pictures.map((p, i) => `**Picture ${PIC[i]}:** ${one(p)}`));
  const c2 = s.exam === "C2 Proficiency";
  const key = s.exam === "A2 Key";
  const model = [`+ Show the ${key ? "model discussion" : "model long turn"} (${s.model.band})`, ...s.model.text.split(/\n+/).map(one).filter(Boolean)].join("\n");
  const lt = s.longTurn;
  const longTurn = !lt
    ? []
    : c2
      ? [`**Part 3 · Long turn.** ${one(lt.question)}`, bullets(lt.ideas ?? []), `> ${one(lt.task)} Talk for ${t.longTurn}. Then your partner answers: “${one(lt.partner)}”`, model]
      : s.exam === "B1 Preliminary"
        ? [`**Part 2 · Long turn.** ${one(lt.task)} **${one(lt.question)}**`, pics, `> Talk about picture A for ${t.longTurn}. Your partner talks about picture B. ${one(lt.partner)} Record yourself and listen back.`, model]
        : [`**Part 2 · Long turn.** ${one(lt.task)} **${one(lt.question)}**`, pics, `> ${s.exam === "C1 Advanced" ? "Choose two of the pictures. " : ""}Talk for ${t.longTurn}. Then your partner answers: “${one(lt.partner)}” (${t.partner}). Record yourself and listen back.`, model];
  const collab = [
    `**${key ? "Part 2 · Discussion" : c2 ? "Part 2 · Collaborative task" : "Part 3 · Collaborative task"}, with a partner.**`,
    ...(c2 && s.collab.first ? [`First, look at pictures A and B and talk together for about a minute: **${one(s.collab.first)}**`, pics] : []),
    `${one(s.collab.task)} **${one(s.collab.question)}**`,
    ...(key ? [pics] : []),
    ...(s.collab.prompts ? [bullets(s.collab.prompts)] : []),
    `> ${one(collabFoot(s))}`,
    ...(key ? [model] : []),
  ];
  const discuss = [`**${key ? "Part 2 · The examiner's questions" : c2 ? "Part 3 · Discussion" : "Part 4 · Discussion"}.** ${key ? "Answer the questions." : "Discuss these questions."}`, bullets(s.part4)];
  return [
    `## Speaking`,
    `> ${s.practice ?? `The Speaking test of Cambridge ${s.exam}`}. In the test you see photographs; here each picture is described in words.`,
    `**Part 1 · Interview.** Answer the questions. Give a reason or an example each time.`,
    bullets(s.part1),
    ...(c2 ? [...collab, ...longTurn] : [...longTurn, ...collab]),
    ...discuss,
    `**Useful phrases**`,
    bullets(s.phrases),
  ];
}

/** The answers with their explanations, after an exam-format set (Grade 10 Entrance): "Show why". */
function examKey(list: Exercise[]): string[] {
  const starts = startsOf(list);
  const lines = list.flatMap((ex, i) => (ex.kind === "choice" ? ex.items.map((it, k) => `**${starts[i] + k}. ${L[it.answer]}** (${one(it.options[it.answer]).replace(/\^\^/g, "")}) ${it.why ? one(it.why) : ""}`.trim()) : []));
  return lines.length ? [[`+ Show the answers and why`, ...lines].join("\n")] : [];
}

export function checkToLessonBody(c: CourseCheck): string {
  if (isExamLevel(c.level) && (c.kind === "mock" || c.kind === "test")) {
    const minutes = c.minutes ?? 60;
    return [
      `## The paper`,
      `> ${minutes} minutes, 40 questions, 0.25 points each (10 points in all). Choose A, B, C or D. Do the questions in any order, and answer every one: a wrong answer loses nothing.`,
      `@timer ${minutes}`,
      ...exercises(c.exercises, true, true),
      `## Answers and explanations`,
      `> Check each part first, then open the answers. Your score out of 10 = the number right × 0.25.`,
      ...examKey(c.exercises),
    ].join("\n\n");
  }
  const b: string[] = [];
  if (c.reading) b.push(...lettered(c.reading.paras));
  if (c.reading) b.push(`## Reading questions`, ...exercises(c.reading.tasks, numberedThrough(c.level)));
  if (isExamLevel(c.level)) b.push(`## Language and exam section`, ...exercises(c.exercises, true, true), ...examKey(c.exercises));
  else b.push(`## Grammar and vocabulary`, ...exercises(c.exercises));
  if (c.speaking.length) b.push(`## Speaking`, bullets(c.speaking));
  if (c.writing.prompt.trim()) {
    b.push(`## Write: your answer`, ...c.writing.prompt.split(/\n\s*\n/).map(one), `Write ${c.writing.target}.`);
    b.push(`## Model answer`, [`+ Show the model answer`, ...c.writing.model.split(/\n+/).map(one).filter(Boolean)].join("\n"));
  }
  return b.join("\n\n");
}

/** Extra practice for a unit as a lesson body (the exercises come from lib/course/practice). */
function extraBody(u: CourseUnit): string {
  const list = extraExercises(u);
  const src = audioSrc(u.code);
  const b: string[] = [
    `## More practice`,
    `More practice on Unit ${u.no}: ${one(u.title)}. Every exercise uses the words, grammar, text and recording of the unit. Press Check after each one: it marks itself.`,
  ];
  if (src && list.some((e) => e.title === "Listen again and complete")) b.push(`@audio ${src}`);
  b.push(...exercises(list));
  return b.join("\n\n");
}

const FIXED_DATE = "2026-12-15T00:00:00.000Z";

/** A course unit, review or test as a Post, so lesson code (progress, hand-in, writing boxes) can use it. */
export function coursePost(slug: string): Post | null {
  if (!isCourseSlug(slug)) return null;
  const sh = sheetOf(slug);
  if (sh) {
    const u = findUnit(sh.code);
    if (!u) return null;
    const body = sh.sheet === "prep" ? prepBody(u, table, (l) => exercises(l)) : extraBody(u);
    const what = sh.sheet === "prep" ? "read and learn before the first class" : "more practice on the unit's words, grammar, reading and listening";
    return { id: slug, kind: "blog", title: `${u.code} ${SHEET_NAME[sh.sheet]}: ${u.title}`, slug, excerpt: `${courseNameOf(u.level)} ${levelLabel(u.level)}, Unit ${u.no}: ${what}.`, body, level: u.level, published: true, published_at: FIXED_DATE, created_at: FIXED_DATE };
  }
  const code = slug.slice(7).toUpperCase();
  const u = findUnit(code);
  if (u) return { id: slug, kind: "blog", title: `${u.code} ${u.title}`, slug, excerpt: `${courseNameOf(u.level)} ${levelLabel(u.level)}, Unit ${u.no}: ${u.theme}.`, body: unitToLessonBody(u), level: u.level, published: true, published_at: FIXED_DATE, created_at: FIXED_DATE };
  const c = findCheck(code);
  if (c) return { id: slug, kind: "blog", title: `${c.level} ${c.title}`, slug, excerpt: `${courseNameOf(c.level)} ${levelLabel(c.level)}: ${c.covers}.`, body: checkToLessonBody(c), level: c.level, published: true, published_at: FIXED_DATE, created_at: FIXED_DATE };
  return null;
}

/** The page where a lesson or course item is done: /library/<slug> or /course/<level>/<code>. */
export function lessonHref(slug: string) {
  return isCourseSlug(slug) ? coursePath(slug.slice(7)) : `/library/${slug}`;
}

/** Course items for the teacher's "Set work" list, this class's level first. */
export function courseWorkOptions(classLevel: string) {
  const order = [...ALL_LEVELS].sort((a, b) => (classLevel.includes(a) ? -1 : classLevel.includes(b) ? 1 : 0));
  return order.flatMap((lv) =>
    levelItems(lv)
      .filter((i) => i.ready)
      .flatMap((i) => {
        const group = `${courseNameOf(lv)} ${levelLabel(lv)}${classLevel.includes(lv) ? " (this class)" : ""}`;
        const main = { value: `course:${unitSlug(i.code)}`, label: i.kind === "unit" ? `${unitLabel(i.no)}: ${i.title}` : i.title, group };
        if (i.kind !== "unit") return [main];
        // Before class (to read before the first class of the unit), the unit, then its extra practice.
        return [
          { value: `course:${sheetSlug(i.code, "prep")}`, label: `${unitLabel(i.no)} · ${SHEET_NAME.prep}: ${i.title}`, group },
          main,
          { value: `course:${sheetSlug(i.code, "extra")}`, label: `${unitLabel(i.no)} · ${SHEET_NAME.extra}: ${i.title}`, group },
        ];
      }),
  );
}
