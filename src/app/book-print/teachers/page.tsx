/** Print view of the Writing & Speaking teacher's notes. Only exists while the books are being built (BOOK_PRINT=1). */
import { notFound } from "next/navigation";
import TeacherNotes from "@/components/book/TeacherNotes";
import "../[vol]/book-fonts.css";
import "../[vol]/book.css";
import "../../course-print/[level]/course.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Teacher's notes print view", robots: { index: false, follow: false } };

export default function TeacherNotesPrint() {
  if (process.env.BOOK_PRINT !== "1") notFound();
  const css = `@page { @top-right { content: "Academic IELTS Writing & Speaking · Teacher's notes"; } @bottom-left { content: "Aenglish · for teachers only"; } }`;
  return (
    <div className="bk-root">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <TeacherNotes />
    </div>
  );
}
