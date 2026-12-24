/**
 * Sends a course book PDF, with ?part=homework its homework book PDF, or with ?part=teacher its teacher's book (teachers only) (Core English A1–C2, Academic IELTS Band 5–7, 7–8, 8+, Grade 10 Entrance English) to a signed-in, approved member.
 * The PDFs live outside /public (private/downloads) so nobody can fetch them without an account.
 */
import { createReadStream, statSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse, type NextRequest } from "next/server";
import { getSessionProfile, isMember } from "@/lib/auth";
import { canOpenCourse, courseAccess } from "@/lib/course-access";
import { coreBookHref } from "@/lib/book/web";

export const runtime = "nodejs";
import { bookFile } from "@/lib/course/book-files";

export const dynamic = "force-dynamic";

const LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2", "i5", "i7", "i8", "g9", "grammar", "vocabulary"];
/** Core English A1–C2, the three Academic IELTS course books, Grade 10 Entrance English, the Core English Grammar and
 * Vocabulary books; ?part=homework the homework book, ?part=teacher the teacher's book (names in lib/course/book-files). */
const fileOf = (level: string) => bookFile(level, "course");
const homeworkOf = (level: string) => bookFile(level, "homework");
const teacherOf = (level: string) => bookFile(level, "teacher");

export async function GET(req: NextRequest, { params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  if (!LEVELS.includes(level)) return new NextResponse("Not found", { status: 404 });

  const { user, profile } = await getSessionProfile();
  if (!user || !isMember(profile)) return NextResponse.redirect(new URL("/downloads", req.url));

  const part = req.nextUrl.searchParams.get("part");
  const homework = part === "homework";
  const teacher = part === "teacher";
  if ((homework || teacher) && !/^([abc][12]|i[578]|g9)$/.test(level)) return new NextResponse("Not found", { status: 404 });
  // The teacher's book has every answer key, so it is for teachers and the admin only.
  if (teacher && !(profile && (profile.role === "teacher" || profile.role === "admin"))) return new NextResponse("The teacher's book is for teachers.", { status: 403 });
  // Course books open only for the classes on that course; Core Grammar and Vocabulary are free (src/lib/course-access.ts).
  // A friendly page (the course's book reader) says why and what to do, instead of a bare error.
  if (!canOpenCourse(await courseAccess(), level)) return NextResponse.redirect(new URL(coreBookHref(level.toUpperCase()), req.url), 303);
  const name = teacher ? teacherOf(level) : homework ? homeworkOf(level) : fileOf(level);
  const file = path.join(process.cwd(), "private", "downloads", name);
  let size: number;
  try {
    size = statSync(file).size;
  } catch {
    return new NextResponse("This book is being updated. Please try again in a few minutes.", { status: 503 });
  }
  const inline = req.nextUrl.searchParams.get("view") === "1";
  const stream = Readable.toWeb(createReadStream(file)) as ReadableStream;
  return new NextResponse(stream, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(size),
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${name}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
