/**
 * Print view of a course book (A1–C2). Only exists while a book is being built (BOOK_PRINT=1);
 * on the live site it is a 404. Uses the same fonts, CSS and parts as the Academic IELTS book.
 */
import { notFound } from "next/navigation";
import CourseBook from "@/components/coursebook/CourseBook";
import Workbook from "@/components/coursebook/Workbook";
import TeacherBook from "@/components/coursebook/TeacherBook";
import { RefBookPrint } from "@/components/coursebook/RefBooks";
import { REF_INFO } from "@/lib/book/reference";
import { bookName } from "@/lib/book/web";
import { pageName } from "@/components/book/parts";
import { COURSE_CHECKS, COURSE_UNITS } from "@/lib/course/units";
import "../../book-print/[vol]/book-fonts.css";
import "../../book-print/[vol]/book.css";
import "./course.css";
import { unitLabel } from "@/lib/course/types";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Course book print view",
  robots: { index: false, follow: false },
};

const LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2", "i5", "i7", "i8", "g9"];

export default async function CoursePrint({
  params,
  searchParams,
}: {
  params: Promise<{ level: string }>;
  searchParams: Promise<{ vn?: string; book?: string }>;
}) {
  if (process.env.BOOK_PRINT !== "1") notFound();
  const { level } = await params;
  const { vn, book } = await searchParams;
  const homework = book === "homework";
  const teacher = book === "teacher";
  if (level === "grammar" || level === "vocabulary") {
    const t = REF_INFO[level].title;
    const J0 = JSON.stringify;
    const css0 = `@page { @top-right { content: ${J0(t)}; } @bottom-left { content: ${J0(`Aenglish · ${t}`)}; } }`;
    return (
      <div className="bk-root">
        <style dangerouslySetInnerHTML={{ __html: css0 }} />
        <RefBookPrint book={level} />
      </div>
    );
  }
  if (!LEVELS.includes(level)) notFound();
  const L = level.toUpperCase();
  const units = COURSE_UNITS.filter((u) => u.level === L);
  const checks = COURSE_CHECKS.filter((c) => c.level === L);
  const title = homework ? `${bookName(L)} · Homework` : teacher ? `${bookName(L)} · Teacher's book` : bookName(L);
  const J = JSON.stringify;
  const heads = [
    { name: pageName("intro"), left: homework ? "How to use this homework book" : teacher ? "How to use this teacher's book" : "How to use this book", right: title },
    {
      name: pageName("appx"),
      left: "Audio scripts and answer key",
      right: title,
    },
    { name: pageName("plan"), left: "Your homework plan", right: title },
    ...units.map((u) => ({
      name: pageName((homework ? "hw" : teacher ? "tg" : "") + u.code.toLowerCase()),
      left: `${unitLabel(u.no)} · ${u.theme}`,
      right: `${u.code} · ${u.title}`,
    })),
    ...checks.map((c) => ({
      name: pageName((homework ? "hw" : teacher ? "tg" : "") + c.code.toLowerCase()),
      left: c.covers,
      right: `${c.code} · ${c.title}`,
    })),
  ]
    .map(
      (h) =>
        `@page ${h.name} { @top-left { content: ${J(h.left)}; } @top-right { content: ${J(h.right)}; } }`,
    )
    .join("\n");
  const css = `@page { @top-right { content: ${J(title)}; } @bottom-left { content: ${J(`Aenglish · ${title}`)}; } }\n${heads}`;
  return (
    <div className={`bk-root${L === "G9" ? " bk-exam" : ""}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {teacher ? (
        <TeacherBook level={L} units={units} checks={checks} />
      ) : homework ? (
        <Workbook level={L} units={units} checks={checks} vn={vn !== "0"} />
      ) : (
        <CourseBook level={L} units={units} checks={checks} vn={vn !== "0"} />
      )}
    </div>
  );
}
