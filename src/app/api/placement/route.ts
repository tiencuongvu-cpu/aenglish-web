/**
 * The two level checks (General English A1–C2 and Academic IELTS). The browser sends only answers; the server
 * marks them, picks the course and the class, and saves the result for a signed-in student.
 * POST {kind:"general", step:"block", answers, upto}  -> {stop, level}  (part 1, after each level page)
 * POST {kind:"general"|"ielts", step:"finish", answers} -> {result, id, saved}
 */
import { NextResponse } from "next/server";
import { getSessionProfile } from "@/lib/auth";
import type { Answers } from "@/lib/ielts-tests/types";
import { generalResult, levelFromPartOne, markGeneral, markPartOne, partTwoLevel, stopAfter, type GeneralAnswers } from "@/lib/placement/general";
import { ieltsResult, markIelts, type IeltsAnswers } from "@/lib/placement/ielts";
import { notifyPlacement } from "@/lib/placement/notify";
import { classesFor, courseIntro, finish, placementsOf, savePlacement } from "@/lib/placement/store";
import { logStudy } from "@/lib/progress/study";
import { createAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const MAX_PER_DAY = 6;

const bad = (msg: string, status = 400) => NextResponse.json({ error: msg }, { status });

/** Answers as {question number: text}, capped, so nothing large or odd reaches the marker. */
function clean(a: unknown): Answers {
  const out: Answers = {};
  if (!a || typeof a !== "object") return out;
  for (const [k, v] of Object.entries(a as Record<string, unknown>).slice(0, 300)) {
    const n = Number(k);
    if (Number.isInteger(n) && n > 0 && n < 1000 && (typeof v === "string" || typeof v === "number")) out[n] = String(v).slice(0, 80);
  }
  return out;
}

type Body = { kind?: string; step?: string; upto?: number; answers?: Record<string, unknown> };

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return bad("Bad request.");
  }
  const a = body.answers ?? {};

  if (body.kind === "general" && body.step === "block") {
    const scores = markPartOne(clean(a.one));
    const upto = Math.max(0, Math.min(5, Number(body.upto) || 0));
    const stop = stopAfter(scores, upto);
    return NextResponse.json({ stop, level: stop ? partTwoLevel(levelFromPartOne(scores.slice(0, upto + 1)).overall) : null });
  }

  if (body.step !== "finish" || (body.kind !== "general" && body.kind !== "ielts")) return bad("Unknown request.");

  let base, code: string | null, score: number, total: number, answers: GeneralAnswers | IeltsAnswers;
  if (body.kind === "general") {
    answers = { one: clean(a.one), reading: clean(a.reading), listening: clean(a.listening) };
    const m = markGeneral(answers);
    const r = generalResult(m);
    base = r;
    code = r.courseLevel;
    score = m.partOneScore + m.reading.score + m.listening.score;
    total = m.partOneTotal + m.reading.total + m.listening.total;
  } else {
    answers = { language: clean(a.language), listening: clean(a.listening), reading: clean(a.reading) };
    const m = markIelts(answers);
    const r = ieltsResult(m);
    base = r;
    code = r.courseLevel;
    score = m.language.score + m.listening.score + m.reading.score;
    total = m.language.total + m.listening.total + m.reading.total;
  }
  // The extra fields of the marker's result are not part of the saved result.
  const { courseLevel: _c, ...rest } = base as typeof base & { courseLevel?: unknown; suggestIelts?: unknown; core?: unknown };
  delete (rest as Record<string, unknown>).suggestIelts;
  delete (rest as Record<string, unknown>).core;
  void _c;

  const admin = createAdminClient();
  const result = finish(rest, code, await classesFor(admin, code));
  const course = courseIntro(result.course);

  const { profile } = await getSessionProfile();
  if (!profile) return NextResponse.json({ result, course, id: null, saved: "guest" });
  if (profile.role !== "student" || profile.status === "rejected") return NextResponse.json({ result, course, id: null, saved: "staff" });
  // A few saved checks a day is plenty; past that the result is shown but not saved, so the list stays readable.
  const since = Date.now() - 86400000;
  const today = (await placementsOf(admin, profile.id, 20)).filter((r) => new Date(r.taken_at).getTime() >= since);
  if (today.length >= MAX_PER_DAY) return NextResponse.json({ result, course, id: null, saved: "limit" });
  const id = await savePlacement(admin, profile.id, result, score, total, answers);
  if (!id) return NextResponse.json({ result, course, id: null, saved: "error" });
  await logStudy(admin, profile.id, "level").catch(() => {});
  // Cô An hears about the first check of each kind in a day; later ones are on the student's page.
  if (!today.some((r) => r.kind === result.kind))
    await notifyPlacement({ id, studentId: profile.id, name: profile.full_name ?? "", result }).catch((e) => console.error("Level check notice failed:", e));
  return NextResponse.json({ result, course, id, saved: "saved" });
}
