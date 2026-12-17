/**
 * "Picked for you" on the student dashboard (Vu, 17 Dec 2026): up to three things to study next, each with the
 * reason, worked out from the student's own results (level check, lesson scores, IELTS bands, course).
 * Only links to material that is already on the site; nothing here is stored.
 */
import type { SkillSeries } from "@/components/ielts/BandTracker";
import { BOOK_INFO } from "@/lib/book/files";
import { REF_INFO } from "@/lib/book/reference";
import { bookOf } from "@/lib/academic-books/web";
import { bookName, coreSlug } from "@/lib/book/web";
import { levelsCovered } from "@/lib/format";
import type { Post } from "@/lib/posts";

export type Rec = { key: string; icon: string; kind: string; title: string; why: string; intro: string; href: string; cta: string };

type LessonRow = { slug: string; title: string; level: string | null; score: number; total: number; done_parts: number; all_parts: number; updated_at: string };

const SKILL = { listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking" } as const;
const CORE = ["A1", "A2", "B1", "B2", "C1", "C2"];
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const band = (n: number) => (Math.round(n * 2) / 2).toFixed(1);

function skillBook(skill: keyof typeof SKILL): { title: string; intro: string; href: string } {
  if (skill === "writing" || skill === "speaking") return { title: BOOK_INFO[skill].title, intro: BOOK_INFO[skill].blurb, href: `/books/${skill}` };
  const o = bookOf(skill);
  return { title: o?.title ?? `Academic IELTS ${SKILL[skill]}`, intro: o?.subtitle ? `${o.subtitle}.` : "", href: `/books/${skill}` };
}

export function recommend(input: {
  level?: string;
  levelDate?: string | null;
  lessons: LessonRow[];
  bands: SkillSeries[];
  posts: Post[];
  course?: string | null; // the level code of the student's class course (B2, I7), if any
  member: boolean; // books and IELTS tests are for approved members
  shown?: string[]; // lesson slugs already on the dashboard, not suggested twice
}): Rec[] {
  const out: Rec[] = [];
  const { level, lessons } = input;

  // 1. A lesson to finish or to try again (the most recent one).
  const unfinished = lessons.find((l) => l.all_parts > 0 && l.done_parts > 0 && l.done_parts < l.all_parts && !l.slug.startsWith("course-"));
  const weak = lessons.find((l) => l.all_parts > 0 && l.done_parts >= l.all_parts && l.total > 0 && l.score / l.total < 0.6 && !l.slug.startsWith("course-"));
  if (unfinished) {
    out.push({ key: "finish", icon: "📖", kind: "Lesson", title: unfinished.title || "Your last lesson", href: `/library/${unfinished.slug}`, cta: "Finish the lesson",
      why: `You have done ${unfinished.done_parts} of ${unfinished.all_parts} parts.`,
      intro: "Finish the last parts to complete it: a finished lesson gives 10 Aenglish points, and 5 more at 80% or better." });
  } else if (weak) {
    const pct = Math.round((weak.score / weak.total) * 100);
    out.push({ key: "retry", icon: "🔁", kind: "Lesson", title: weak.title || "A lesson to try again", href: `/library/${weak.slug}`, cta: "Try it again",
      why: `You scored ${pct}% on it.`,
      intro: "Read the story again, then redo the questions you missed. Your best score is kept, and 80% or better gives 5 more points." });
  }

  // 2. The weakest IELTS skill, when at least two skills have a band.
  const skills = input.bands.filter((s) => s.bands.length > 0).map((s) => ({ skill: s.skill, mean: avg(s.bands.slice(-3)) }));
  if (!input.member) {
    // Waiting for approval: books and tests open later, so only lessons and the level check are suggested.
  } else if (skills.length >= 2) {
    const sorted = [...skills].sort((a, b) => a.mean - b.mean);
    const low = sorted[0];
    const high = sorted[sorted.length - 1];
    if (high.mean - low.mean >= 0.5) {
      const b = skillBook(low.skill);
      out.push({ key: `skill-${low.skill}`, icon: "🎯", kind: "Book + practice", title: b.title, href: b.href, cta: "Open the book",
        why: `Your recent ${SKILL[low.skill]} bands average ${band(low.mean)}, your lowest skill (${SKILL[high.skill]}: ${band(high.mean)}).`,
        intro: `${b.intro} Then practise on the ${SKILL[low.skill]} page under IELTS > Learn.` });
    }
  } else if (level && ["B1", "B2", "C1", "C2"].includes(level) && !input.bands.some((s) => s.bands.length)) {
    out.push({ key: "first-test", icon: "📝", kind: "IELTS test", title: "Your first IELTS Reading test", href: "/tests", cta: "Choose a test",
      why: `Your level is ${level}, where IELTS Academic preparation can start, and you have no IELTS band yet.`,
      intro: "One Reading test (3 passages, 40 questions, 60 minutes) gives you a first band. Your band tracker then follows every test you take." });
  }

  // 3. A book for the student's level (or the level check first).
  if (!level) {
    out.push({ key: "level", icon: "🧭", kind: "Level check", title: "Find your level", href: "/level-test", cta: "Take the level check",
      why: "We don't know your level yet, so these suggestions are general.",
      intro: "20 to 45 minutes, with your result and a detailed report straight away. Afterwards the lessons, books and course suggested here match your level." });
  } else if (input.member && input.course) {
    out.push({ key: "course-book", icon: "📘", kind: "Book", title: `${bookName(input.course)} book`, href: `/books/${coreSlug(input.course)}`, cta: "Read online",
      why: `Your class studies ${bookName(input.course)}.`,
      intro: "Every unit of your course in one book, to read online or download, with the homework book next to it. Read a unit before class and you will follow more easily." });
  } else if (input.member && CORE.includes(level)) {
    const grammar = REF_INFO.grammar;
    out.push({ key: "core-grammar", icon: "📘", kind: "Book", title: grammar.title, href: "/books/core-grammar", cta: "Read online",
      why: `${input.levelDate ? `Your level check on ${input.levelDate}` : "Your level"} says ${level}.`,
      intro: `${grammar.sub}. Start with the ${level} pages; each level ends with a Check yourself page.` });
  }

  // 4. Fill up to three with a free lesson at the student's level that they have not opened.
  if (out.length < 3) {
    const opened = new Set([...lessons.map((l) => l.slug), ...(input.shown ?? [])]);
    const p = input.posts.find((x) => x.kind === "news" && !opened.has(x.slug) && (!level || levelsCovered(x.level).includes(level)));
    if (p) out.push({ key: "lesson", icon: "📰", kind: "Free lesson", title: p.title, href: `/library/${p.slug}`, cta: "Start the lesson",
      why: level ? `It is written for ${p.level}, which fits your level ${level}.` : "It is this week's newest lesson.",
      intro: p.excerpt || "A true story with vocabulary, quizzes and IELTS practice." });
  }
  return out.slice(0, 3);
}
