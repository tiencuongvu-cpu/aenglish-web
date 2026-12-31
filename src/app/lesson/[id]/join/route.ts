/**
 * "Join class": checks the person is in the class and the lesson is open (15 minutes before the start
 * until it ends), marks a student's attendance (present, or late after 10 minutes; a teacher's own
 * mark is never changed), then sends them to the class's Google Meet or Zoom link.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionProfile } from "@/lib/auth";
import { joinLink, lessonFor } from "@/lib/class-lesson";
import { isDsat } from "@/lib/class-course";
import { PARENT_GATE_URL, parentGate } from "@/lib/parent-details";
import { joinStatus, lessonState } from "@/lib/online-class";
import { createAdminClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  let dsat = false;
  const back = (q: string) =>
    NextResponse.redirect(new URL(`${dsat ? "/andsat/buoi-hoc" : "/lesson"}/${id}?${q}`, req.url), 303);
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile)
    return NextResponse.redirect(
      new URL(`/login?next=${encodeURIComponent(`/lesson/${id}`)}`, req.url),
      303,
    );
  if (profile.status !== "active")
    return NextResponse.redirect(new URL("/pending", req.url), 303);

  const access = await lessonFor(supabase, user.id, id);
  if (!access) return NextResponse.redirect(new URL("/", req.url), 303);
  const { lesson } = access;
  dsat = isDsat(access.course);
  if (access.student && !access.classRole && (await parentGate(supabase, user.id, lesson.class_id))) return NextResponse.redirect(new URL(dsat ? "/andsat/student#phu-huynh" : PARENT_GATE_URL, req.url), 303);
  const state = lessonState(lesson);
  if (state !== "open" && !access.classRole) return back(`closed=${state}`);
  const link = await joinLink(lesson);
  if (!link) return back("nolink=1");

  if (access.student && !access.classRole && state === "open") {
    const admin = createAdminClient();
    const { data: mark } = await admin
      .from("attendance")
      .select("source, joined_at")
      .eq("session_id", lesson.id)
      .eq("student_id", user.id)
      .maybeSingle();
    if (!mark || mark.source === "join") {
      const at = mark?.joined_at
        ? new Date(mark.joined_at as string).getTime()
        : Date.now();
      const { error } = await admin
        .from("attendance")
        .upsert(
          {
            session_id: lesson.id,
            student_id: user.id,
            status: joinStatus(lesson, at),
            source: "join",
            joined_at: new Date(at).toISOString(),
            marked_at: new Date().toISOString(),
            marked_by: null,
          },
          { onConflict: "session_id,student_id" },
        );
      if (error) console.error("Join attendance:", error.message);
    }
  }
  return NextResponse.redirect(link, 303);
}
