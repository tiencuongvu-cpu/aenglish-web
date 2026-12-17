/**
 * Sends a course book PDF, or with ?part=homework its homework book PDF (Core English A1–C2, Academic IELTS Band 5–7, 7–8, 8+) to a signed-in, approved member.
 * The PDFs live outside /public (private/downloads) so nobody can fetch them without an account.
 */
import { createReadStream, statSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse, type NextRequest } from "next/server";
import { getSessionProfile, isMember } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2", "i5", "i7", "i8", "grammar", "vocabulary"];
/** Core English A1–C2, the three Academic IELTS course books, and the Core English Grammar and Vocabulary books. */
const fileOf = (level: string) => (/^i[578]$/.test(level) ? `aenglish-academic-ielts-course-${level}.pdf` : `aenglish-core-english-${level}.pdf`);
/** The homework book of a course (?part=homework): every homework day with its exercises and the answer key. */
const homeworkOf = (level: string) => (/^i[578]$/.test(level) ? `aenglish-academic-ielts-homework-${level}.pdf` : `aenglish-core-english-homework-${level}.pdf`);

export async function GET(req: NextRequest, { params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  if (!LEVELS.includes(level)) return new NextResponse("Not found", { status: 404 });

  const { user, profile } = await getSessionProfile();
  if (!user || !isMember(profile)) return NextResponse.redirect(new URL("/downloads", req.url));

  const homework = req.nextUrl.searchParams.get("part") === "homework";
  if (homework && !/^([abc][12]|i[578])$/.test(level)) return new NextResponse("Not found", { status: 404 });
  const name = homework ? homeworkOf(level) : fileOf(level);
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
