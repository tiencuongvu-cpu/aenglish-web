/**
 * Saved study progress API (migration 008).
 * GET  ?slug=<lesson>   -> this member's saved result for one lesson (scores, last answers, saved writing)
 * GET  ?list=1          -> slugs of lessons this member has worked on (for "Done" marks in lists)
 * POST {action:"lesson", slug, ex, answers}  -> the server marks one exercise and saves the best score
 * POST {action:"level", answers}             -> the server marks the level check and saves the level and answers
 * The browser never sends a score: the server works it out from the answers.
 */
import { NextResponse } from "next/server";
import { getSessionProfile, isMember } from "@/lib/auth";
import { getSettings } from "@/lib/content/settings";
import { levelFromScore } from "@/lib/content/site";
import { parseLesson } from "@/lib/lesson";
import { cleanAnswers, exercisePoints, exercisesOfBody, gradeExercise, logStudy, nextPart, type LessonResult, type PartResult } from "@/lib/progress/study";
import { handInLesson } from "@/lib/ielts-tasks";
import { wordKey } from "@/lib/progress/words";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { findLessonPost } from "@/lib/course/lesson-source";
import { isCourseSlug } from "@/lib/course/online";

export const dynamic = "force-dynamic";

/** The lesson's vocabulary words (as the lesson spells them) that the student has saved. */
function savedOf(vocab: string[], saved: { word: string }[]) {
  const keys = new Set(saved.map((w) => wordKey(w.word)));
  return vocab.filter((v) => keys.has(wordKey(v)));
}

const bad = (msg: string, status = 400) => NextResponse.json({ error: msg }, { status });
const noStore = { headers: { "Cache-Control": "private, no-store" } };

export async function GET(req: Request) {
  const url = new URL(req.url);
  const { supabase, profile } = await getSessionProfile();
  if (!profile) return NextResponse.json({ signedIn: false }, noStore);
  // Students waiting for approval save free lessons too (and earn points); writing marking stays for members.
  const member = profile.role === "student" && (isMember(profile) || profile.status === "pending");
  const base = { signedIn: true, member, pending: profile.status !== "active", role: profile.role };
  if (!member) return NextResponse.json(base, noStore);

  if (url.searchParams.get("list")) {
    const { data } = await supabase.from("lesson_results").select("slug, score, total, done_parts, all_parts").eq("student_id", profile.id).limit(2000);
    return NextResponse.json({ ...base, results: data ?? [] }, noStore);
  }
  const slug = String(url.searchParams.get("slug") ?? "").slice(0, 200);
  if (!slug) return bad("Which lesson?");
  const post = await findLessonPost(slug);
  const vocab = post ? parseLesson(post.body).flatMap((b) => (b.type === "vocab" ? b.items.map((v) => v.word) : [])) : [];
  const [{ data }, { data: words }, { data: writings }] = await Promise.all([
    supabase.from("lesson_results").select("parts, score, total, done_parts, all_parts, updated_at").eq("student_id", profile.id).eq("slug", slug).maybeSingle(),
    // All saved words (only the word): a word saved from another lesson with other capitals still shows ★.
    vocab.length ? supabase.from("word_bank").select("word").eq("student_id", profile.id).limit(2000) : Promise.resolve({ data: [] as { word: string }[] }),
    supabase.from("lesson_writings").select("part, body, word_count, updated_at").eq("student_id", profile.id).eq("slug", slug).limit(20),
  ]);
  return NextResponse.json({ ...base, result: data ?? null, words: savedOf(vocab, (words ?? []) as { word: string }[]), writings: writings ?? [] }, noStore);
}

type Body = { action?: string; slug?: string; ex?: number; answers?: unknown };

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return bad("Bad request.");
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return bad("Log in to save your score.", 401);
  const { data: me } = await supabase.from("profiles").select("id, role, status").eq("id", user.id).single();
  if (!me || me.role !== "student") return bad("Scores are saved for student accounts.", 403);
  // Students waiting for approval may save a level check and free lessons (Vu, 17 Dec 2026); course units wait for approval.
  if (me.status === "rejected") return bad("Your score can't be saved on this account.", 403);
  const admin = createAdminClient();

  if (body.action === "level") {
    const { levelTest } = await getSettings();
    const answers = body.answers;
    if (!Array.isArray(answers) || answers.length !== levelTest.length) return bad("Please answer every question.");
    const score = levelTest.filter((q, i) => answers[i] === q.a).length;
    const level = levelFromScore(score, levelTest.length);
    // Keep each answer with its question, options and key: the admin may change the test later.
    const kept = levelTest.map((q, i) => ({
      q: q.q.slice(0, 400),
      o: q.o.map((o) => String(o).slice(0, 200)),
      a: q.a,
      pick: typeof answers[i] === "number" && Number.isInteger(answers[i]) ? (answers[i] as number) : null,
    }));
    const row = { student_id: user.id, level, score, total: levelTest.length, taken_at: new Date().toISOString() };
    let { error } = await admin.from("level_checks").insert({ ...row, answers: kept });
    // Before migration 010 there is no answers column: still save the level.
    if (error && /answers/.test(error.message)) ({ error } = await admin.from("level_checks").insert(row));
    if (error) {
      console.error("Saving level check failed:", error.message);
      return bad("Your result could not be saved. Please try again.", 500);
    }
    await logStudy(admin, user.id, "level");
    return NextResponse.json({ saved: true, level, score, total: levelTest.length });
  }

  if (body.action !== "lesson") return bad("Unknown action.");
  const slug = String(body.slug ?? "").slice(0, 200);
  const post = await findLessonPost(slug);
  if (!post) return bad("Lesson not found.", 404);
  // A course unit counts only for students whose class studies that course (the same rule as the unit page).
  if (isCourseSlug(slug)) {
    if (me.status !== "active") return bad("Course units open once your teacher approves your account.", 403);
    const mine = await supabase.rpc("my_courses");
    const open = mine.error ? null : ((mine.data ?? []) as unknown[]).map((r) => String(typeof r === "string" ? r : Object.values(r as object)[0]).toUpperCase());
    if (open && !open.includes(String(post.level ?? "").toUpperCase())) return bad("This unit is part of a course your class doesn't study.", 403);
  }
  const exercises = exercisesOfBody(post.body);
  const ex = Number(body.ex);
  if (!Number.isInteger(ex) || !exercises[ex]) return bad("Exercise not found.", 404);
  const marked = gradeExercise(exercises[ex], body.answers);
  if (!marked) return bad("Please answer the questions first.");

  const { data: old } = await admin.from("lesson_results").select("parts, first_at").eq("student_id", user.id).eq("slug", slug).maybeSingle();
  const now = new Date().toISOString();
  const parts: Record<string, PartResult> = { ...((old?.parts as Record<string, PartResult>) ?? {}) };
  // Keep this try's answers (and the best try's), so the student, the teacher and the admin can look back.
  parts[ex] = nextPart(parts[ex], marked.score, marked.total, cleanAnswers(exercises[ex], body.answers as unknown[]), now);
  // Drop parts that no longer exist (the lesson was edited), then add up the best scores.
  for (const k of Object.keys(parts)) if (!exercises[Number(k)]) delete parts[k];
  const row: Omit<LessonResult, "first_at"> & { student_id: string; first_at?: string } = {
    student_id: user.id,
    slug,
    title: post.title,
    level: post.level ?? null,
    parts,
    score: Object.values(parts).reduce((n, p) => n + p.b, 0),
    total: exercises.reduce((n, e) => n + exercisePoints(e), 0),
    done_parts: Object.keys(parts).length,
    all_parts: exercises.length,
    updated_at: now,
  };
  const { error } = await admin.from("lesson_results").upsert(old ? row : Object.assign(row, { first_at: now }), { onConflict: "student_id,slug" });
  if (error) {
    console.error("Saving lesson result failed:", error.message);
    return bad("Your score could not be saved. Please try again.", 500);
  }
  await logStudy(admin, user.id, "lesson", slug);
  await handInLesson(admin, user.id, slug, row);
  return NextResponse.json({ saved: true, part: parts[ex], score: row.score, total: row.total, done_parts: row.done_parts, all_parts: row.all_parts });
}
