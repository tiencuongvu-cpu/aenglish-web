/**
 * Aenglish Core English online: every unit, review and test becomes a lesson body in the lesson
 * format (src/lib/lesson.ts), so the course uses the same quizzes, gap fills, writing boxes,
 * marking (/api/progress) and class hand-in as Library lessons. Slugs: "course-b1-03", "course-b1-r1", "course-b1-t".
 * Vietnamese notes are for the printed book only and are left out here (owner's choice, Dec 2026).
 */
import fs from "node:fs";
import path from "node:path";
import type { Post } from "@/lib/posts";
import { planOf } from "./framework";
import type { CourseCheck, CourseUnit, Exercise, Level } from "./types";
import { COURSE_CHECKS, COURSE_UNITS } from "./units";

/** Core English levels. The Academic IELTS courses (I5 = Band 5–7, I7 = Band 7–8, I8 = Band 8+) share the same pipeline. */
export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const IELTS_LEVELS: Level[] = ["I5", "I7", "I8"];
export const ALL_LEVELS: Level[] = [...LEVELS, ...IELTS_LEVELS];
export const COURSE_NAME = "Aenglish Core English";
export const IELTS_COURSE_NAME = "Aenglish Academic IELTS";
export const isIeltsLevel = (lv: string) => /^I[578]$/i.test(lv);
export const courseNameOf = (lv: string) => (isIeltsLevel(lv) ? IELTS_COURSE_NAME : COURSE_NAME);
/** "B1 Intermediate", "Band 7–8". */
export const levelLabel = (lv: string) => {
  const p = planOf(lv);
  return isIeltsLevel(lv) ? (p?.name ?? lv) : `${lv.toUpperCase()} ${p?.name ?? ""}`.trim();
};

export const unitSlug = (code: string) => `course-${code.toLowerCase()}`;
export const isCourseSlug = (slug: string) => /^course-([abc][12]|i[578])-(\d\d|r[12]|t)$/.test(slug);
export const levelOfCode = (code: string) => code.slice(0, 2).toUpperCase() as Level;
export const coursePath = (code: string) => `/course/${code.slice(0, 2).toLowerCase()}/${code.toLowerCase()}`;
export const isLevel = (s: string): s is Level => (ALL_LEVELS as string[]).includes(s);

/** Everything in one level's book, in book order: units 1–6, Review 1, units 7–12, Review 2, the test. */
export type BookItem = { code: string; kind: "unit" | "review" | "test"; no?: number; title: string; theme: string; grammar?: string; ielts?: string; ready: boolean };

export function levelItems(level: Level): BookItem[] {
  const plan = planOf(level);
  if (!plan) return [];
  const unit = (no: number): BookItem => {
    const p = plan.units.find((u) => u.no === no)!;
    const code = `${level}-${String(no).padStart(2, "0")}`;
    return { code, kind: "unit", no, title: p.title, theme: p.theme, grammar: p.grammar, ielts: p.ielts, ready: COURSE_UNITS.some((u) => u.code === code) };
  };
  const check = (code: string, kind: "review" | "test", title: string, theme: string): BookItem => {
    const c = COURSE_CHECKS.find((x) => x.code === code);
    return { code, kind, title: c?.title ?? title, theme: c?.covers ?? theme, ready: !!c };
  };
  return [
    ...[1, 2, 3, 4, 5, 6].map(unit),
    check(`${level}-R1`, "review", "Review 1: Units 1–6", "Units 1–6"),
    ...[7, 8, 9, 10, 11, 12].map(unit),
    check(`${level}-R2`, "review", "Review 2: Units 7–12", "Units 7–12"),
    check(`${level}-T`, "test", isIeltsLevel(level) ? "End-of-course test" : "End-of-level test", "Units 1–12"),
  ];
}

export const findUnit = (code: string) => COURSE_UNITS.find((u) => u.code.toLowerCase() === code.toLowerCase()) ?? null;
export const findCheck = (code: string) => COURSE_CHECKS.find((c) => c.code.toLowerCase() === code.toLowerCase()) ?? null;

/** The recording of a unit's listening, if it has been made (public/course-audio/b1-03.mp3). Checked at build time. */
export function audioSrc(code: string): string | null {
  const file = `${code.toLowerCase()}.mp3`;
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "course-audio", file)) ? `/course-audio/${file}` : null;
  } catch {
    return null;
  }
}

// ---------- unit -> lesson body ----------

const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
const one = (s: string) => s.replace(/\s*\n+\s*/g, " ").trim();
const cell = (s: string) => one(s).replace(/\|/g, "/");
const table = (head: string[], rows: string[][]) => [`| ${head.map(cell).join(" | ")} |`, ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`)].join("\n");
const bullets = (items: string[]) => items.map((i) => `- ${one(i)}`).join("\n");

function exercise(ex: Exercise, n: number): string[] {
  const head = `**${n}. ${one(ex.title)}** ${one(ex.instruction)}`;
  switch (ex.kind) {
    case "choice":
      return [head, ...ex.items.map((it) => [`? ${one(it.q)}`, ...it.options.map((o, i) => `(${i === it.answer ? "x" : " "}) ${one(o)}`)].join("\n"))];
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
    case "gaps":
      return [head, ex.items.map((s) => `_ ${one(s)}`).join("\n")];
    case "open":
      return [
        head,
        bullets(ex.items.map((it, i) => `${i + 1}. ${it.q}`)),
        [`+ Show the answers`, ...ex.items.map((it, i) => `${i + 1}. ${one(it.answer)}`)].join("\n"),
      ];
  }
}

function exercises(list: Exercise[]): string[] {
  return list.flatMap((ex, i) => exercise(ex, i + 1));
}

const lettered = (paras: string[]) => paras.map((p) => one(p));

/** The unit as a lesson body. The reading text comes first (lettered A, B, C… on the page), then the nine parts. */
export function unitToLessonBody(u: CourseUnit): string {
  const b: string[] = [];
  b.push(...lettered(u.reading.paras));

  b.push(`## Reading questions`, ...exercises(u.reading.tasks));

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
  b.push(...exercises(l.tasks));
  b.push([`+ Show the script`, ...l.script.map(([s, line]) => `**${one(s)}:** ${one(line)}`)].join("\n"));

  const p = u.pron;
  b.push(`## Pronunciation: ${p.title}`, ...p.explain.map(one), `**Say these aloud.**`, bullets(p.drill), ...exercises(p.practice));

  const s = u.speaking;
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

  u.writing.tasks.forEach((t) => {
    const label = t.label.replace(/^Writing\s*\d*\s*·\s*/i, "");
    b.push(`## Write: ${label}`, one(t.prompt));
    if (t.table) b.push(`**${one(t.table.caption)}**`, table(t.table.head, t.table.rows));
    b.push(`Write ${t.target}.`, `**Plan**`, bullets(t.plan.map((r) => `**${r.role}:** ${r.idea}${r.develop.length ? ` (${r.develop.join("; ")})` : ""}`)));
    if (t.trap) b.push(`> ${one(t.trap)}`);
    b.push(`## Model answer: ${label}`, [`+ Show the model answer`, ...t.model.split(/\n+/).map(one).filter(Boolean)].join("\n"));
  });

  const st = u.study;
  b.push(`## Language to remember`, table(["Grammar", "From this unit", "Why it works"], st.grammar));
  if (st.vocab.length) b.push(`**Words**`, bullets(st.vocab.map(([w, m]) => `**${w}**: ${m}`)));
  if (st.phrases.length) b.push(`**Useful phrases**`, bullets(st.phrases));
  if (st.sentences?.length) b.push(`**Learn these sentences by heart**`, bullets(st.sentences));

  b.push(`## Unit review`, ...exercises(u.review));
  return b.join("\n\n");
}

export function checkToLessonBody(c: CourseCheck): string {
  const b: string[] = [];
  if (c.reading) b.push(...lettered(c.reading.paras));
  if (c.reading) b.push(`## Reading questions`, ...exercises(c.reading.tasks));
  b.push(`## Grammar and vocabulary`, ...exercises(c.exercises));
  b.push(`## Speaking`, bullets(c.speaking));
  b.push(`## Write: your answer`, one(c.writing.prompt), `Write ${c.writing.target}.`);
  b.push(`## Model answer`, [`+ Show the model answer`, ...c.writing.model.split(/\n+/).map(one).filter(Boolean)].join("\n"));
  return b.join("\n\n");
}

const FIXED_DATE = "2026-12-15T00:00:00.000Z";

/** A course unit, review or test as a Post, so lesson code (progress, hand-in, writing boxes) can use it. */
export function coursePost(slug: string): Post | null {
  if (!isCourseSlug(slug)) return null;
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
      .map((i) => ({
        value: `course:${unitSlug(i.code)}`,
        label: i.kind === "unit" ? `Unit ${i.no}: ${i.title}` : i.title,
        group: `${courseNameOf(lv)} ${levelLabel(lv)}${classLevel.includes(lv) ? " (this class)" : ""}`,
      })),
  );
}
