/**
 * Sends a book PDF to a signed-in, approved member. The PDFs live outside /public
 * (private/downloads) so nobody can fetch them without an account.
 */
import { createReadStream, statSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse, type NextRequest } from "next/server";
import { getSessionProfile, isMember } from "@/lib/auth";
import type { BookVolume } from "@/lib/book/build";
import { BOOK_FILES } from "@/lib/book/files";
import { LANG_BOOK_FILES } from "@/lib/academic-books/files";
import type { LangBook } from "@/lib/academic-books/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest, { params }: { params: Promise<{ vol: string }> }) {
  const { vol } = await params;
  const entry = BOOK_FILES[vol as BookVolume] ?? LANG_BOOK_FILES[vol as LangBook];
  if (!entry) return new NextResponse("Not found", { status: 404 });

  const { user, profile } = await getSessionProfile();
  if (!user || !isMember(profile)) return NextResponse.redirect(new URL("/downloads", req.url));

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
