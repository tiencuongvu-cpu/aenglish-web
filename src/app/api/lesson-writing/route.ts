/**
 * Writing inside a lesson (migration 010, table lesson_writings).
 * POST {slug, part, body} -> saves (or updates) this student's answer to one writing task of a lesson.
 * The server reads the task text from the lesson itself and counts the words; only the text comes
 * from the browser. Same rules as /api/progress: active students only.
 */
import { NextResponse } from "next/server";
import { parseLesson } from "@/lib/lesson";
import { countWords, MAX_WRITING, writingPartsOf } from "@/lib/lesson-writing";
import { logStudy } from "@/lib/progress/study";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { findLessonPost } from "@/lib/course/lesson-source";
import { isCourseSlug } from "@/lib/course/online";
import { canOpenCourse, courseAccess } from "@/lib/course-access";

export const dynamic = "force-dynamic";

const bad = (msg: string, status = 400) => NextResponse.json({ error: msg }, { status });

type Body = { slug?: unknown; part?: unknown; body?: unknown };

export async function POST(req: Request) {
  let input: Body;
  try {
    input = (await req.json()) as Body;
  } catch {
    return bad("Bad request.");
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return bad("Log in to save your writing.", 401);
  const { data: me } = await supabase.from("profiles").select("id, role, status").eq("id", user.id).single();
  if (!me || me.role !== "student") return bad("Writing is saved for student accounts.", 403);
  if (me.status === "rejected") return bad("Your writing can't be saved on this account.", 403);

  const slug = String(input.slug ?? "").slice(0, 200);
  if (isCourseSlug(slug) && me.status !== "active") return bad("Course units open once your teacher approves your account.", 403);
  const post = await findLessonPost(slug);
  if (!post) return bad("Lesson not found.", 404);
  // A course unit saves only for students whose class studies that course (src/lib/course-access.ts).
  if (isCourseSlug(slug) && !canOpenCourse(await courseAccess(), String(post.level ?? ""))) return bad("This unit is part of a course your class doesn't study.", 403);
  const part = writingPartsOf(parseLesson(post.body)).find((p) => p.part === String(input.part ?? ""));
  if (!part) return bad("This writing task is not in the lesson any more.", 404);

  const text = typeof input.body === "string" ? input.body.replace(/\r\n/g, "\n").trimEnd() : "";
  if (!text.trim()) return bad("Write something first.");
  if (text.length > MAX_WRITING) return bad(`That is too long: please keep it under ${MAX_WRITING.toLocaleString("en")} characters.`);

  const now = new Date().toISOString();
  const row = {
    student_id: user.id,
    slug,
    title: post.title.slice(0, 300),
    part: part.part,
    prompt: part.prompt,
    body: text,
    word_count: countWords(text),
    updated_at: now,
  };
  const admin = createAdminClient();
  const { error } = await admin.from("lesson_writings").upsert(row, { onConflict: "student_id,slug,part" });
  if (error) {
    console.error("Saving lesson writing failed:", error.message);
    return bad("Your writing could not be saved. It is still kept on this device: please try again.", 500);
  }
  await logStudy(admin, user.id, "lesson", slug);
  return NextResponse.json({ saved: true, part: part.part, word_count: row.word_count, updated_at: now });
}
