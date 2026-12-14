import { NextResponse } from "next/server";
import { getSessionProfile } from "@/lib/auth";
import { boardCsv, loadClassBoard } from "@/lib/class-board";
import { slugify } from "@/lib/posts";

export const dynamic = "force-dynamic";

/** The class gradebook as a CSV file (teachers of the class and the admin only; RLS decides). */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { supabase, profile } = await getSessionProfile();
  if (!profile || !["teacher", "admin"].includes(profile.role) || profile.status !== "active") return new NextResponse("Not allowed", { status: 403 });
  const b = await loadClassBoard(supabase, (await params).id);
  if (!b) return new NextResponse("Class not found", { status: 404 });
  return new NextResponse(boardCsv(b), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slugify(b.cls.name) || "class"}-marks.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
