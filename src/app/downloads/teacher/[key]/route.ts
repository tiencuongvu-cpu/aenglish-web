/** Sends a teacher-only PDF (teacher's books, teacher's notes) to a signed-in teacher or the admin. */
import { createReadStream, statSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse, type NextRequest } from "next/server";
import { getSessionProfile } from "@/lib/auth";
import { teacherFile } from "@/lib/course/teacher-files";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const entry = teacherFile(key);
  if (!entry) return new NextResponse("Not found", { status: 404 });
  const { user, profile } = await getSessionProfile();
  if (!user) return NextResponse.redirect(new URL("/login", req.url));
  if (!profile || (profile.role !== "teacher" && profile.role !== "admin")) return new NextResponse("This file is for teachers.", { status: 403 });
  const file = path.join(process.cwd(), "private", "downloads", path.basename(entry.file));
  let size: number;
  try {
    size = statSync(file).size;
  } catch {
    return new NextResponse("This file is being updated. Please try again in a few minutes.", { status: 503 });
  }
  const inline = req.nextUrl.searchParams.get("view") === "1";
  const stream = Readable.toWeb(createReadStream(file)) as ReadableStream;
  return new NextResponse(stream, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(size),
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${entry.file}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
