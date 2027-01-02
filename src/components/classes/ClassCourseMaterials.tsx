import { statSync } from "node:fs";
import { unitCountOf } from "@/lib/course/framework";
import { bookFile } from "@/lib/course/book-files";
import path from "node:path";
import Link from "next/link";
import { courseColor, courseOfLevel, learnHref } from "@/lib/course/catalogue";
import { audioSrc, coursePath, findUnit, isIeltsLevel, levelItems, unitToLessonBody } from "@/lib/course/online";
import type { Level } from "@/lib/course/types";
import { unitLabel } from "@/lib/course/types";

/**
 * Everything for a class's course in one place (Vu, 17 Dec 2026: "bấm lớp nào thì phải có bài vở tất cả
 * của lớp đó"): the course map, books, every unit with a link straight to each skill (Listening with its
 * recording), reviews and the final test, practice and mock tests. Teachers also get the lesson plans,
 * the course plan with assessment forms and the teacher's book.
 */

const anchor = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type Skill = { label: string; icon: string; id: string };
const SKILL_ORDER: [RegExp, string, string][] = [
  [/^reading questions/i, "Reading", "📖"],
  [/^listening/i, "Listening", "🎧"],
  [/^vocabulary/i, "Vocabulary", "🔤"],
  [/^grammar/i, "Grammar", "🧩"],
  [/^speaking/i, "Speaking", "🗣️"],
  [/^write/i, "Writing", "✍️"],
];

/** The skill sections of a unit page, in the order a class works through them. */
function unitSkills(code: string): Skill[] {
  const u = findUnit(code);
  if (!u) return [];
  const heads = [...unitToLessonBody(u).matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  const out: Skill[] = [];
  for (const [re, label, icon] of SKILL_ORDER) {
    const h = heads.find((x) => re.test(x));
    if (h) out.push({ label, icon, id: anchor(h) });
  }
  return out;
}

const fileReady = (name: string) => {
  try {
    return statSync(path.join(process.cwd(), "private", "downloads", name)).size > 0;
  } catch {
    return false;
  }
};

const IELTS_BOOKS: [string, string][] = [
  ["/books/academic-listening", "Listening"],
  ["/books/academic-reading", "Reading"],
  ["/books/academic-writing", "Writing"],
  ["/books/academic-speaking", "Speaking"],
  ["/books/academic-vocabulary", "Vocabulary"],
  ["/books/academic-grammar", "Grammar"],
];

export default function ClassCourseMaterials({ course, teacher, className = "", classId }: { course: string; teacher: boolean; className?: string; classId?: string }) {
  const c = courseOfLevel(course);
  if (!c) return null;
  const lv = c.level.toLowerCase();
  const ielts = isIeltsLevel(c.level);
  const items = levelItems(c.level as Level);
  const color = courseColor(c);
  const teacherBook = bookFile(lv, "teacher");
  const withAudio = items.filter((i) => i.kind === "unit" && audioSrc(i.code)).length;

  return (
    <section className={`card space-y-5 ${className}`} id="course-materials" data-course-materials>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="eyebrow">Everything for this class</p>
          <h2 className="h2 text-2xl">{c.name}</h2>
          <p className="mt-1 text-sm text-mute">
            {c.weeks} weeks · {c.series !== "core" ? "Starter unit · " : ""}{unitCountOf(c.level)} units · 2 reviews · final test{c.series === "exam10" ? " · 20 mock exams" : ""} · {withAudio} unit recordings. Tap a skill to go straight to it.
          </p>
        </div>
        <span className={`badge text-white ${color.solid}`}>{c.short}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        <Link href={learnHref(c)} className="btn">🗺️ Course map and programme</Link>
        <Link href={`/course/${lv}/book?view=1`} className="btn-ghost" target="_blank">📗 Student&apos;s book</Link>
        <Link href={`/course/${lv}/book?part=homework&view=1`} className="btn-ghost" target="_blank">📝 Homework book</Link>
        {teacher && classId && <Link href={`/teacher/classes/${classId}/assess`} className="btn-ghost">✅ Fill in assessment forms</Link>}
        {teacher && <Link href={`/course/${lv}/assessment`} className="btn-ghost">📋 Course plan and assessment forms</Link>}
        {teacher && (fileReady(teacherBook)
          ? <Link href={`/course/${lv}/book?part=teacher&view=1`} className="btn-ghost" target="_blank">📘 Teacher&apos;s book</Link>
          : <span className="btn-ghost cursor-default opacity-70">📘 Teacher&apos;s book: being prepared</span>)}
        {teacher && <Link href={`/teacher/resources#${lv}`} className="btn-ghost">🧰 All teaching resources</Link>}
      </div>

      <ol className="divide-y divide-line rounded-2xl border border-line">
        {items.map((it) => {
          const skills = it.kind === "unit" && it.ready ? unitSkills(it.code) : [];
          const href = coursePath(it.code);
          const hasAudio = it.kind === "unit" && !!audioSrc(it.code);
          return (
            <li key={it.code} className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:justify-between" data-unit={it.code}>
              <div className="min-w-0">
                <Link href={href} className="font-bold hover:underline">
                  {it.kind === "unit" ? `${unitLabel(it.no)} · ${it.title}` : it.title}
                </Link>
                {it.kind !== "unit" && <span className="ml-2 text-xs text-mute">{it.kind === "test" ? "final test" : "review"}</span>}
                {!it.ready && <span className="badge ml-2 bg-butter-100">Coming soon</span>}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <Link key={s.label} href={`${href}#${s.id}`} className={`chip text-xs ${s.label === "Listening" && hasAudio ? "bg-sky-100" : "bg-white"}`}>
                    {s.icon} {s.label}
                  </Link>
                ))}
                {teacher && it.kind === "unit" && it.ready && (
                  <Link href={`${href}/teacher`} className="chip bg-butter-100 text-xs">🧑‍🏫 Lesson plan</Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {ielts ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-line p-4">
            <p className="font-bold">IELTS practice and mock tests</p>
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              <Link href="/tests#listening" className="chip bg-sky-100">🎧 Listening tests</Link>
              <Link href="/tests#reading" className="chip bg-white">📖 Reading tests</Link>
              <Link href="/writing" className="chip bg-white">✍️ Writing practice</Link>
              <Link href="/speaking" className="chip bg-white">🗣️ Speaking practice</Link>
              <Link href="/tests#mock" className="chip bg-white">⏱️ Full mock tests</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-line p-4">
            <p className="font-bold">Academic IELTS books</p>
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              {IELTS_BOOKS.map(([h, l]) => (
                <Link key={h} href={h} className="chip bg-white">{l}</Link>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
        {c.series === "exam10" && (
          <div className="rounded-2xl border border-line p-4" data-mock-exams>
            <p className="font-bold">Mock exams (40 questions, 60 minutes)</p>
            <p className="mt-1 text-sm text-mute">Mocks 1 to 6 are in the homework plan. Use mocks 7 to 20 for extra practice; 17 to 20 are a little harder than the real paper.</p>
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              {items.filter((i) => i.kind === "mock").map((i) => (
                <Link key={i.code} href={coursePath(i.code)} className="chip bg-butter-100">⏱️ {i.title}</Link>
              ))}
            </div>
          </div>
        )}
        <div className="rounded-2xl border border-line p-4">
          <p className="font-bold">More practice</p>
          <div className="mt-2 flex flex-wrap gap-2 text-sm">
            <Link href="/books/core-grammar" className="chip bg-white">🧩 Core Grammar book</Link>
            <Link href="/books/core-vocabulary" className="chip bg-white">🔤 Core Vocabulary book</Link>
            <Link href="/library" className="chip bg-white">📰 News Lessons</Link>
            <Link href="/tips" className="chip bg-white">💡 Study tips</Link>
          </div>
        </div>
        </div>
      )}
    </section>
  );
}
