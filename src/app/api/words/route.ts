/**
 * Word bank API (migration 010). Students save words from a lesson's vocabulary cards and review them.
 * POST {action:"add", slug, word}      -> save a word (the meaning and example come from the lesson itself)
 * POST {action:"remove", word}         -> take a word out of the bank
 * POST {action:"review", word, grade}  -> again | hard | good | easy; the server works out the next review day
 */
import { NextResponse } from "next/server";
import { publishedPosts } from "@/lib/content/cache";
import { parseLesson } from "@/lib/lesson";
import { vnDay } from "@/lib/pig/engine";
import { logStudy } from "@/lib/progress/study";
import { GRADES, schedule, wordKey, type Grade } from "@/lib/progress/words";
import { createAdminClient, createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
const bad = (msg: string, status = 400) => NextResponse.json({ error: msg }, { status });
const MAX_WORDS = 2000;

type Body = { action?: string; slug?: string; word?: string; grade?: string };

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
  if (!user) return bad("Log in to save words.", 401);
  const { data: me } = await supabase.from("profiles").select("role, status").eq("id", user.id).single();
  if (!me || me.role !== "student" || me.status !== "active") return bad("The word bank is for approved student accounts.", 403);
  const admin = createAdminClient();
  const word = String(body.word ?? "").slice(0, 80);

  if (body.action === "add") {
    const post = (await publishedPosts()).find((p) => p.slug === String(body.slug ?? ""));
    if (!post) return bad("Lesson not found.", 404);
    const card = parseLesson(post.body)
      .flatMap((b) => (b.type === "vocab" ? b.items : []))
      .find((v) => wordKey(v.word) === wordKey(word));
    if (!card) return bad("That word is not in this lesson.", 404);
    const { count } = await admin.from("word_bank").select("word", { count: "exact", head: true }).eq("student_id", user.id);
    if ((count ?? 0) >= MAX_WORDS) return bad(`Your word bank is full (${MAX_WORDS} words). Remove some mastered words first.`);
    const { error } = await admin
      .from("word_bank")
      .upsert(
        { student_id: user.id, word: card.word.slice(0, 80), meaning: card.meaning.slice(0, 400), example: (card.example ?? "").slice(0, 400), slug: post.slug, box: 0, due: vnDay(), added_at: new Date().toISOString() },
        { onConflict: "student_id,word", ignoreDuplicates: true },
      );
    if (error) {
      console.error("Word bank add:", error.message);
      return bad("The word could not be saved. Please try again.", 500);
    }
    return NextResponse.json({ saved: true, word: card.word });
  }

  if (body.action === "remove") {
    await admin.from("word_bank").delete().eq("student_id", user.id).eq("word", word);
    return NextResponse.json({ removed: true });
  }

  if (body.action === "review") {
    const grade = String(body.grade) as Grade;
    if (!GRADES.includes(grade)) return bad("Unknown grade.");
    const { data: row } = await admin.from("word_bank").select("box, reps, lapses").eq("student_id", user.id).eq("word", word).maybeSingle();
    if (!row) return bad("Word not found.", 404);
    const next = schedule(Number(row.box), grade);
    const { error } = await admin
      .from("word_bank")
      .update({ box: next.box, due: next.due, reps: Number(row.reps) + 1, lapses: Number(row.lapses) + (grade === "again" ? 1 : 0), reviewed_at: new Date().toISOString() })
      .eq("student_id", user.id)
      .eq("word", word);
    if (error) return bad("Could not save the review.", 500);
    await logStudy(admin, user.id, "review");
    return NextResponse.json({ ...next });
  }
  return bad("Unknown action.");
}
