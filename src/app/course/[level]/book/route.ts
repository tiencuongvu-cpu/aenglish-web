/**
 * Sends the Core English course book PDF for one level to a signed-in, approved member.
 * The PDFs live outside /public (private/downloads) so nobody can fetch them without an account.
 */
import { createReadStream, statSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse, type NextRequest } from "next/server";
import { getSessionProfile, isMember } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"];

export async function GET(req: NextRequest, { params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  if (!LEVELS.includes(level)) return new NextResponse("Not found", { status: 404 });

  const { user, profile } = await getSessionProfile();
  if (!user || !isMember(profile)) return NextResponse.redirect(new URL("/downloads", req.url));

  const name = `aenglish-core-english-${level}.pdf`;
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
