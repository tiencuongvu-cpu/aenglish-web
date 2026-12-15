/**
 * Download one backup file (admin only). The files hold every student's data and the password hashes,
 * so keep downloaded copies somewhere private (e.g. your own Google Drive, not a shared folder).
 */
import { createReadStream, statSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { backupDir, FILE_RE } from "@/lib/ops/backup";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  // Full check with Supabase Auth (not only the cookie), because these files hold everyone's data.
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = user ? await supabase.from("profiles").select("role").eq("id", user.id).single() : { data: null };
  if (!user || profile?.role !== "admin") return NextResponse.redirect(new URL("/login", req.url));
  if (!FILE_RE.test(name)) return new NextResponse("Not found", { status: 404 });
  const file = path.join(backupDir(), path.basename(name));
  let size: number;
  try {
    size = statSync(file).size;
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
  return new NextResponse(Readable.toWeb(createReadStream(file)) as ReadableStream, {
    headers: {
      "Content-Type": "application/gzip",
      "Content-Length": String(size),
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
