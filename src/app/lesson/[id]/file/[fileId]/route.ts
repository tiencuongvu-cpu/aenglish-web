/** Opens a lesson file for the class's students, its teachers and the admin, through a one-minute link. */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionProfile } from "@/lib/auth";
import { lessonFor } from "@/lib/class-lesson";
import { createAdminClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; fileId: string }> },
) {
  const { id, fileId } = await params;
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile || profile.status !== "active")
    return NextResponse.redirect(new URL("/login", req.url), 303);
  const access = await lessonFor(supabase, user.id, id);
  if (!access || !/^[0-9a-f-]{36}$/i.test(fileId))
    return new NextResponse("Not found", { status: 404 });
  const admin = createAdminClient();
  const { data: f } = await admin
    .from("session_files")
    .select("path, name")
    .eq("id", fileId)
    .eq("session_id", id)
    .maybeSingle();
  if (!f) return new NextResponse("Not found", { status: 404 });
  const download =
    req.nextUrl.searchParams.get("download") === "1"
      ? { download: String(f.name) }
      : undefined;
  const { data, error } = await admin.storage
    .from("lesson-files")
    .createSignedUrl(String(f.path), 60, download);
  if (error || !data?.signedUrl)
    return new NextResponse("We couldn't open this file just now.", {
      status: 502,
    });
  return NextResponse.redirect(data.signedUrl, 303);
}
