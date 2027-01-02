/**
 * What each lesson of a course asks for, in one place: what to do before it, the homework after it, which parts of
 * which books to read, and more practice from everything the site has (Vu, 2 Jan 2027: "học sinh làm nhiều, đọc nhiều,
 * tận dụng hết các nguồn học"). Used by the timetable, the lesson page and the homework tasks.
 * Every link goes to a page that exists: `scripts/check-timetable.ts` checks them.
 */
import { holidaysBetween } from "@/lib/holidays";
import { addDays } from "@/lib/schedule";
import { refHref } from "@/lib/book/reference";
import { coreItemHref } from "@/lib/book/web";
import { TOPIC_LABEL, topicsOf } from "@/lib/topics";
import { LANG_BOOKS } from "@/lib/academic-books";
import { chapterHref, chaptersOf } from "@/lib/academic-books/web";
import { band9Links, type Band9Link } from "./band9";
import { schedule, type Course, type Day, type Week } from "./catalogue";
import { buildHomeworkPlan, dayLabel, hanoiIso, PLAN_MARK, unitSlug, type PlanTask } from "./homework-plan";
import { grammarRef, languageOf, vocabRef } from "./ielts-language";
import { coursePath } from "./online";
import { COURSE_UNITS } from "./units";
import type { CourseUnit, Level } from "./types";

export type RefLink = { label: string; href: string };
export type DatedDay = { date: string; day: Day; week: Week };
export type CourseClass = {
  no: number;
  topic: string; // the class_sessions topic that stands for this lesson
  code: string; // B1-03, B1-R1…
  week: Week;
  day: Day;
  /** 1, 2, 3… within its unit or review. */
  nth: number;
  homework: Day[];
};

const classCache = new Map<string, CourseClass[]>();

/** Every class of the course, in order, with the homework days that follow it. */
export function courseClasses(c: Course): CourseClass[] {
  const had = classCache.get(c.slug);
  if (had) return had;
  const out: CourseClass[] = [];
  const nth = new Map<string, number>();
  for (const w of schedule(c))
    for (const d of w.days) {
      if (d.kind === "class" || d.kind === "test") {
        const code = w.code ?? "";
        nth.set(code, (nth.get(code) ?? 0) + 1);
        out.push({ no: out.length + 1, topic: `${w.title}: ${d.title}`.slice(0, 200), code, week: w, day: d, nth: nth.get(code)!, homework: [] });
      } else if (d.kind === "homework") out[out.length - 1]?.homework.push(d);
    }
  classCache.set(c.slug, out);
  return out;
}

/**
 * The real date of each course day, from the real dates of the classes: homework comes on the days after its class, one
 * piece a day, before the next class. When classes are close together (Saturday and Sunday) it goes on into the free days
 * after the next class, never past the one after that; public holidays are left free when another day can take it.
 * Key: "week-day". Days of a class without a date are left out.
 */
export function courseDates(c: Course, classDate: (topic: string) => string | undefined): Map<string, string> {
  const out = new Map<string, string>();
  const classes = courseClasses(c);
  const weekOf = new Map(schedule(c).flatMap((w) => w.days.map((d) => [d, w] as const)));
  const num = (w: Week, d: Day) => (w.no - 1) * 7 + d.day;
  const inClass = new Set(classes.flatMap((k) => classDate(k.topic) ?? []));
  const taken = new Map<string, number>(); // minutes of homework on each day
  const off = (d: string) => holidaysBetween(d, d).some((h) => h.usual);
  const free = (d: string) => !inClass.has(d) && !taken.has(d);
  classes.forEach((k, i) => {
    const on = classDate(k.topic);
    if (!on) return;
    out.set(`${k.week.no}-${k.day.day}`, on);
    const later = [1, 2].map((n) => classes[i + n] && classDate(classes[i + n].topic)).map((d) => (d && d > on ? d : undefined));
    for (const h of k.homework) {
      const w = weekOf.get(h)!;
      const usual = addDays(on, num(w, h) - num(k.week, k.day));
      let date = usual;
      if ((later[0] && usual >= later[0]) || !free(usual) || off(usual)) {
        const upTo = (end: string | undefined, ok: (d: string) => boolean) => {
          for (let d = addDays(on, 1), n = 0; n < 21 && (!end || d < end); d = addDays(d, 1), n++) if (ok(d)) return d;
        };
        const calm = (d: string) => free(d) && !off(d);
        // No day of its own left: on the day with the least homework before the class after next.
        const least = () => {
          let best = on;
          for (let d = addDays(on, 1); later[1] && d < later[1]; d = addDays(d, 1)) if (!inClass.has(d) && (best === on || taken.get(d)! < taken.get(best)!)) best = d;
          return best;
        };
        date = upTo(later[0], calm) ?? upTo(later[1], calm) ?? upTo(later[1] ?? later[0], free) ?? least();
      }
      taken.set(date, (taken.get(date) ?? 0) + h.minutes);
      out.set(`${w.no}-${h.day}`, date);
    }
  });
  return out;
}

// ---------- what to read ----------

/** Grade 10 Entrance units and the Core English Grammar pages on the same points. */
const G9_GRAMMAR: Record<number, string[]> = {
  0: ["A2-01", "A2-02", "A2-08"],
  1: ["B1-10"],
  2: ["A2-04", "A2-09", "B2-02"],
  3: ["B1-04", "A2-06", "A2-11"],
  4: ["A2-05", "B1-02", "B2-08"],
  5: ["A2-07", "B1-03"],
  6: ["B1-10", "B2-11"],
  7: ["B1-09", "B2-09"],
  8: ["B1-08", "A1-03"],
  9: ["B1-08", "B1-07"],
  10: ["B2-06"],
  11: ["B1-06"],
  12: ["B1-12"],
};

const find = (code: string) => COURSE_UNITS.find((u) => u.code === code);
const book = (l: Band9Link): RefLink => ({ label: `${l.book}, ${l.label}`, href: l.href });
const coreGrammar = (code: string): RefLink => ({ label: `Core English Grammar, ${code}: ${find(code)?.grammar.title ?? code}`, href: `${refHref("grammar", code.slice(0, 2))}#g-${code.toLowerCase()}` });
const coreWords = (u: CourseUnit): RefLink => ({ label: `Core English Vocabulary, ${u.code}: the key words of “${u.title}”`, href: `${refHref("vocabulary", u.level)}#v-${u.code.toLowerCase()}` });
const courseBook = (code: string, title: string): RefLink => ({ label: `Course book, ${title}`, href: coreItemHref(code) });
const chaptersFor = (codes: string[], b: "grammar" | "vocabulary"): RefLink[] => {
  const nos = [...new Set(codes.map((c) => (b === "grammar" ? grammarRef(c) : vocabRef(c))?.chapter).filter((n): n is number => !!n))];
  const o = LANG_BOOKS[b];
  return nos.flatMap((no) => {
    const ch = chaptersOf(o).find((x) => x.c.no === no);
    return ch ? [{ label: `${o.title}, Chapter ${no}: ${ch.c.title}`, href: chapterHref(b, no) }] : [];
  });
};
const mock = (n: number): RefLink => ({ label: `Mock exam ${n}: a full 40-question paper, 60 minutes, every answer explained`, href: coursePath(`G9-M${n}`) });
const isBook = (slug: string) => (l: Band9Link) => l.ready && l.href.startsWith(`/books/${slug}/`);

export type LessonWork = { before: RefLink[]; read: RefLink[]; more: RefLink[] };

/** Before the class, in the books, and more practice, for one class of the course. */
export function lessonWork(level: string, k: Pick<CourseClass, "code" | "nth" | "week" | "day">): LessonWork {
  const lv = level.toUpperCase() as Level;
  const u = find(k.code);
  const ielts = lv.startsWith("I");
  const before: RefLink[] = [];
  const read: RefLink[] = [];
  const more: RefLink[] = [];
  if (!u) {
    // A review or the test: go back over the books, then the nearest thing to the real exam.
    read.push(courseBook(k.code, k.week.title));
    const key = k.code.slice(3);
    if (ielts && (key === "R1" || key === "R2")) {
      const L = languageOf(lv, key);
      if (L) read.push(...(k.nth === 1 ? chaptersFor(L.grammar, "grammar") : chaptersFor(L.vocab, "vocabulary")));
    }
    if (ielts) more.push(key === "T" ? { label: "A full mock test: Listening, Reading, Writing and Speaking", href: "/tests#mock" } : k.nth === 1 ? { label: "A full Reading or Listening test, timed", href: "/tests" } : { label: "A full Speaking mock test", href: "/speaking/mock" });
    else {
      const g = lv === "G9" ? "b1" : lv.toLowerCase();
      read.push(k.nth === 1 ? { label: `Core English Grammar, ${g.toUpperCase()}: read the rules again, then do “Check yourself” at the end`, href: refHref("grammar", g) } : { label: `Core English Vocabulary, ${g.toUpperCase()}: cover the meanings and test yourself`, href: refHref("vocabulary", g) });
      if (lv === "G9") more.push(mock((key === "R1" ? 6 : key === "R2" ? 8 : 16) + k.nth));
      if (lv === "B2" || lv === "C1" || lv === "C2") more.push(k.nth === 1 ? { label: "An Academic IELTS Reading or Listening test, timed", href: "/tests" } : { label: "A Speaking mock test, with feedback", href: "/speaking/mock" });
      more.push({ label: k.nth === 1 ? "Your whole course: finish any unit that is not complete" : "My words: review every saved word that is due", href: k.nth === 1 ? `/course/${lv.toLowerCase()}` : "/student/words" });
    }
    return { before, read, more };
  }

  const go = band9Links(u.code);
  const take = (slug: string, n = 9) => go.filter(isBook(slug)).slice(0, n).map(book);
  const pick = (start: string) => go.filter((l) => l.ready && l.href.startsWith(start)).map(book);
  const unitName = u.no === 0 ? "Starter unit" : `Unit ${u.no}`;
  if (k.nth === 1) before.push({ label: `“Before class” page of ${unitName}: words, grammar and the text (about 30 minutes)`, href: coursePath(`${u.code}-prep`) });
  const sheet: RefLink = { label: `“Extra practice” of ${unitName}: marks itself`, href: coursePath(`${u.code}-extra`) };
  const t = topicsOf({ slug: "", kind: "news", title: `${u.title} ${u.theme}`, excerpt: u.title, body: "" })[0];
  const news: RefLink = { label: t ? `One News Lesson on ${TOPIC_LABEL[t].toLowerCase()}: choose your level` : "One News Lesson: choose your level", href: t ? `/library?topic=${t}` : "/library" };
  const words: RefLink = { label: "My words: save this lesson's new words and review the ones that are due", href: "/student/words" };

  if (ielts) {
    if (u.no === 0) {
      // The Starter unit: the grammar map first, then accuracy and how to use the Vocabulary book.
      const g = take("grammar");
      if (k.nth === 1) {
        read.push(courseBook(u.code, `${unitName}: ${u.title}`), ...g.slice(0, 2));
        more.push(news, words);
      } else {
        read.push(...g.slice(2), ...take("vocabulary"));
        more.push(sheet, { label: "How Writing and Speaking are marked, with Band 9 answers", href: "/ielts" });
      }
    } else if (k.nth === 1) {
      read.push(courseBook(u.code, `${unitName}: ${u.title}`), ...take("reading"), ...take("vocabulary"));
      more.push(...pick("/ielts/practice/reading"), ...pick("/tests/mock"), news, words);
    } else {
      read.push(...take("listening"), ...take("grammar"));
      more.push(...pick("/ielts/practice/listening"), ...pick("/writing"), ...pick("/speaking"), sheet);
    }
    return { before, read, more };
  }
  if (lv === "G9") {
    if (k.nth === 1) {
      read.push(courseBook(u.code, `${unitName}: ${u.title}`), ...(G9_GRAMMAR[u.no] ?? []).map(coreGrammar));
      more.push(news, words);
    } else {
      read.push(courseBook(u.code, `${unitName}: the exam practice pages`));
      // From Unit 7 on, one full extra paper a week (the first six mocks are already in the course weeks).
      more.push(sheet, ...(u.no >= 7 ? [mock(u.no + 4)] : []), words);
    }
    return { before, read, more };
  }
  // Core English: four classes a unit, each with its own reading and practice.
  if (k.nth === 1) {
    read.push(courseBook(u.code, `${unitName}: ${u.title}`), coreWords(u), ...take("vocabulary"));
    more.push(news, words);
  } else if (k.nth === 2) {
    read.push(coreGrammar(u.code), ...take("grammar"));
    more.push(sheet);
  } else if (k.nth === 3) {
    read.push(courseBook(u.code, `${unitName}: the listening script and the speaking pages`));
    more.push(...pick("/speaking"), { label: "Pig Talk: speak for 5 minutes about this week's news", href: "/play" });
  } else {
    read.push(courseBook(u.code, `${unitName}: the writing model and “Language to remember”`));
    more.push(...pick("/writing"), words);
  }
  return { before, read, more };
}

// ---------- the homework tasks of a class with a timetable ----------

/** The course homework, dated by the class's own timetable, with the book pages to read for each unit. */
export function homeworkFor(c: Course, classDate: (topic: string) => string | undefined): PlanTask[] {
  const dates = courseDates(c, classDate);
  return buildHomeworkPlan(c, "", {
    dateOf: (w, d) => dates.get(`${w}-${d}`),
    read: (code) => [...new Set(courseClasses(c).filter((k) => k.code === code).flatMap((k) => lessonWork(c.level, k).read.map((r) => r.label)))],
  });
}

/**
 * The two extra sheets of every unit as tasks: "Before class" for the days before its first class and
 * "Extra practice" up to three days after its last homework. They mark themselves and are handed in like a unit.
 */
export function sheetTasks(c: Course, classDate: (topic: string) => string | undefined): PlanTask[] {
  const dates = courseDates(c, classDate);
  const out: PlanTask[] = [];
  const units = new Map<string, CourseClass[]>();
  for (const k of courseClasses(c)) if (find(k.code)) units.set(k.code, [...(units.get(k.code) ?? []), k]);
  for (const [code, ks] of units) {
    const u = find(code)!;
    const first = classDate(ks[0].topic);
    const lastClass = ks[ks.length - 1];
    const after = lastClass.homework.map((h) => dates.get(`${lastClass.week.no}-${h.day}`)).filter((d): d is string => !!d).sort().pop() ?? classDate(lastClass.topic);
    const name = u.no === 0 ? "Starter unit" : `Unit ${u.no}`;
    const add = (sheet: "prep" | "extra", from: string, to: string, hm: string, how: string) =>
      out.push({
        item: unitSlug(`${code}-${sheet}`),
        code: `${code}-${sheet}`,
        title: `${name} · ${sheet === "prep" ? "Before class" : "Extra practice"}: ${u.title}`,
        firstIso: hanoiIso(from),
        dueIso: hanoiIso(to, hm),
        instructions: [`${PLAN_MARK}: ${c.name}, ${name}.`, how, `Deadline: ${dayLabel(to)} at ${hm === "21:00" ? "9 pm" : hm}.`, "", `${dayLabel(from)} · ${sheet === "prep" ? "Before class (30 min): read the page for the next unit and check the words" : "Extra practice (30 min): start the extra exercises of the unit"}`].join("\n"),
      });
    if (first) add("prep", addDays(first, -2), addDays(first, -1), "21:00", "Read this page before the first class of the unit: its words, grammar and text. You will understand and speak more in class. Press Check at the end.");
    if (after) add("extra", addDays(after, 1), addDays(after, 3), "21:00", "More exercises on the unit's words, grammar, reading and listening. Press Check after each one: it marks itself, and your best score is handed in.");
  }
  return out;
}
