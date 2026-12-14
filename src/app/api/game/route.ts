/**
 * Word of the Week API. The answer never leaves the server until the game is over.
 * GET                       -> this week's game: { week, number, length, level, tries }
 * POST { week, guesses }    -> colours for every guess; when solved or after 6 tries also the word,
 *                              its meaning, example and lesson. Signed-in active students get the
 *                              study day logged (kind "game", ref = week) the first time they finish.
 */
import { NextResponse } from "next/server";
import { getSessionProfile, isMember } from "@/lib/auth";
import { publishedPosts } from "@/lib/content/cache";
import { logStudy } from "@/lib/progress/study";
import { createAdminClient } from "@/lib/supabase/server";
import { cleanGuess, markGuess, MAX_TRIES, pickWord } from "@/lib/word-game";

export const dynamic = "force-dynamic";

const noStore = { headers: { "Cache-Control": "no-store" } };
const bad = (msg: string, status = 400, extra: Record<string, unknown> = {}) => NextResponse.json({ error: msg, ...extra }, { status, ...noStore });

async function thisWeek() {
  return pickWord(await publishedPosts());
}

export async function GET() {
  const pick = await thisWeek();
  if (!pick) return bad("The Word of the Week is resting this week. Please come back soon!", 503);
  return NextResponse.json({ week: pick.week, number: pick.number, length: pick.word.length, level: pick.level, tries: MAX_TRIES }, noStore);
}

export async function POST(req: Request) {
  let body: { week?: unknown; guesses?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return bad("Bad request.");
  }
  const pick = await thisWeek();
  if (!pick) return bad("The Word of the Week is resting this week. Please come back soon!", 503);
  // A game started last week can't be finished with this week's word.
  if (body.week !== pick.week) return bad("A new word is ready! Your board has been cleared.", 409, { newWeek: true, week: pick.week });
  if (!Array.isArray(body.guesses) || body.guesses.length < 1 || body.guesses.length > MAX_TRIES) return bad(`Send 1 to ${MAX_TRIES} guesses.`);
  const guesses: string[] = [];
  for (const raw of body.guesses) {
    const g = cleanGuess(raw, pick.word.length);
    if (!g) return bad(`Every guess must be ${pick.word.length} letters (a–z).`);
    guesses.push(g);
  }
  // Nothing after the winning guess counts.
  const win = guesses.indexOf(pick.word);
  const used = win >= 0 ? guesses.slice(0, win + 1) : guesses;
  const marks = used.map((g) => markGuess(g, pick.word));
  const solved = win >= 0;
  const done = solved || used.length >= MAX_TRIES;
  if (!done) return NextResponse.json({ week: pick.week, marks, solved, done }, noStore);

  let saved = false;
  const { profile } = await getSessionProfile();
  if (profile && profile.role === "student" && isMember(profile)) {
    const admin = createAdminClient();
    // One study day per weekly game (a finished game reopened on another day doesn't add a new day).
    const { data } = await admin.from("study_log").select("day").eq("student_id", profile.id).eq("kind", "game").eq("ref", pick.week).limit(1);
    if (!data?.length) await logStudy(admin, profile.id, "game", pick.week);
    saved = true;
  }
  return NextResponse.json(
    {
      week: pick.week,
      marks,
      solved,
      done,
      saved,
      answer: { word: pick.word, meaning: pick.meaning, example: pick.example, slug: pick.slug, title: pick.title, level: pick.level },
    },
    noStore,
  );
}
