/**
 * Course unit recordings (Vu, 24 Dec 2026: course audio only for people on the course).
 * The files live outside /public (private/course-audio), so a direct link no longer opens them.
 * The URL stays /course-audio/<code>.mp3; this route plays a file only for someone who may open that
 * course (canOpenCourse), except the unit 12 recordings of A1–C2, which the free level check plays.
 * Supports Range requests so the player can seek.
 */
import { createReadStream, statSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse, type NextRequest } from "next/server";
import { canOpenCourse, courseAccess } from "@/lib/course-access";
import { LEVELS } from "@/lib/placement/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NAME = /^([a-z][a-z0-9])-([a-z0-9]{2,3})\.mp3$/;
/** The level check (open to everyone) plays the unit 12 recording of each Core English level. */
const isFree = (level: string, unit: string) => unit === "12" && (LEVELS as readonly string[]).includes(level);

export async function GET(req: NextRequest, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const m = NAME.exec(file);
  if (!m) return new NextResponse("Not found", { status: 404 });
  const level = m[1].toUpperCase();
  const free = isFree(level, m[2]);
  if (!free && !canOpenCourse(await courseAccess(), level)) {
    return new NextResponse("This recording opens for the students and teachers of a class on this course.", { status: 403, headers: { "Cache-Control": "private, no-store" } });
  }

  const full = path.join(process.cwd(), "private", "course-audio", file);
  let size: number;
  try {
    size = statSync(full).size;
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
  const base = {
    "Content-Type": "audio/mpeg",
    "Accept-Ranges": "bytes",
    "Cache-Control": free ? "public, max-age=604800" : "private, max-age=604800",
    "X-Robots-Tag": "noindex",
  };
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
  if (range && (range[1] || range[2])) {
    let start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0);
    let end = range[1] && range[2] ? Number(range[2]) : size - 1;
    end = Math.min(end, size - 1);
    if (start > end || start >= size) return new NextResponse(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    start = Math.max(start, 0);
    const stream = Readable.toWeb(createReadStream(full, { start, end })) as ReadableStream;
    return new NextResponse(stream, { status: 206, headers: { ...base, "Content-Length": String(end - start + 1), "Content-Range": `bytes ${start}-${end}/${size}` } });
  }
  const stream = Readable.toWeb(createReadStream(full)) as ReadableStream;
  return new NextResponse(stream, { headers: { ...base, "Content-Length": String(size) } });
}
