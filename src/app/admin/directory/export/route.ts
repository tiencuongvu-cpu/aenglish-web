import { NextResponse } from "next/server";
import { getSessionProfile } from "@/lib/auth";
import { filterParents, filterStudents, filterTeachers, loadDirectory, parentsCsv, studentsCsv, teachersCsv, type DirFilter } from "@/lib/directory";
import { vnToday } from "@/lib/fees";

export const dynamic = "force-dynamic";

/** The school directory as a CSV file that opens in Excel (the admin only), with the same filters as the page. */
export async function GET(req: Request) {
  const { supabase, profile } = await getSessionProfile();
  if (!profile || profile.role !== "admin" || profile.status !== "active") return new NextResponse("Not allowed", { status: 403 });
  const sp = new URL(req.url).searchParams;
  const f: DirFilter = { q: sp.get("q") ?? "", status: sp.get("status") ?? "", course: sp.get("course") ?? "", cls: sp.get("cls") ?? "", teacher: sp.get("teacher") ?? "", tests: sp.get("tests") ?? "" };
  const tab = sp.get("tab") === "teachers" || sp.get("tab") === "parents" ? sp.get("tab")! : "students";
  const d = await loadDirectory(supabase);
  const body = tab === "teachers" ? teachersCsv(filterTeachers(d, f)) : tab === "parents" ? parentsCsv(filterParents(d, f)) : studentsCsv(filterStudents(d, f));
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="aenglish-${tab}-${vnToday()}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
