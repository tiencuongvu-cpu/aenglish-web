/**
 * Opens a teacher applicant's CV, for the admin only. The file stays in the private
 * "teacher-cvs" bucket; it is read with the service role after the admin check and
 * always sent as a download (never shown inside the site).
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionProfile } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/server";
import { CV_BUCKET, cvType, findCv } from "@/lib/teacher-cv";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { profile } = await getSessionProfile();
  if (!profile || profile.role !== "admin" || profile.status !== "active") return NextResponse.redirect(new URL("/login", req.url));
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new NextResponse("Not found", { status: 404 });

  const cv = await findCv(id);
  if (!cv) return new NextResponse("This person hasn't sent a CV.", { status: 404 });
  const { data, error } = await createAdminClient().storage.from(CV_BUCKET).download(cv.path);
  if (error || !data) return new NextResponse("We couldn't open this CV just now.", { status: 502 });

  const { data: p } = await createAdminClient().from("profiles").select("full_name").eq("id", id).maybeSingle();
  const name = (p?.full_name ?? "teacher").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "teacher";
  return new NextResponse(data, {
    headers: {
      "Content-Type": cvType(cv.ext),
      "Content-Disposition": `attachment; filename="CV-${name}.${cv.ext}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
