/**
 * Pig Talk API. The browser sends what the student did; the server asks the coach,
 * works out the kilograms and (for signed-in students) saves the pig. Students never
 * send their own score, so the Hall of Fame board can't be faked.
 */
import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { publishedPosts } from "@/lib/content/cache";
import { getSettings } from "@/lib/content/settings";
import { aiEnabled, coach, toStory, type Story, type Turn } from "@/lib/pig/coach";
import { computeDelta, feedPen, hunger, NEW_PEN, TARGETS, vnDay, vnWeek, type Pen, type QuestionType, type Target } from "@/lib/pig/engine";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { logStudy } from "@/lib/progress/study";

export const dynamic = "force-dynamic";

type Body = {
  action?: "state" | "open" | "answer" | "skip" | "rename" | "visibility";
  slug?: string | null;
  question?: string;
  questionType?: QuestionType;
  turn?: number;
  answer?: string;
  spoken?: boolean;
  conf?: number | null;
  history?: Turn[];
  target?: Target;
  name?: string;
  show?: boolean;
  guestName?: string;
};

type PenRow = Pen & { student_id: string; week_key: string | null; day_answers: number; last_answer: string; hidden?: boolean };

const clip = (s: unknown, n: number) => String(s ?? "").slice(0, n);
/** We keep only a fingerprint of the last answer (to spot repeats), never the answer itself. */
const fingerprint = (s: string) => createHash("sha256").update(s.toLowerCase().replace(/\s+/g, " ").trim()).digest("hex").slice(0, 24);
const bad = (msg: string, status = 400) => NextResponse.json({ error: msg }, { status });

/** The 12 newest LIVE news lessons (scheduled ones wait for their time), from the shared cache. */
async function loadStories(): Promise<Story[]> {
  return (await publishedPosts())
    .filter((p) => p.kind === "news")
    .slice(0, 12)
    .map(toStory);
}

async function whoAmI() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: p } = await supabase.from("profiles").select("id, full_name, role, status").eq("id", user.id).single();
  return p as { id: string; full_name: string; role: string; status: string } | null;
}

/** Load (or create) a student's pen with the service role, applying hunger for missed days. */
async function loadPen(studentId: string, defaultName: string) {
  const admin = createAdminClient();
  const { data } = await admin.from("pig_pens").select("*").eq("student_id", studentId).maybeSingle();
  let pen = data as PenRow | null;
  let note: string | null = null;
  if (!pen) {
    pen = { ...NEW_PEN(defaultName), student_id: studentId, week_key: vnWeek(), day_answers: 0, last_answer: "" };
    await admin.from("pig_pens").insert({ ...pen, updated_at: new Date().toISOString() });
    return { pen, note };
  }
  pen = { ...pen, kg: Number(pen.kg), best_kg: Number(pen.best_kg), week_gain: Number(pen.week_gain) };
  const h = hunger(pen);
  if (h.loss > 0) {
    pen = h.pen;
    note = `${pen.pig_name} waited ${h.missed} day${h.missed > 1 ? "s" : ""} without a chat and lost ${h.loss.toFixed(1)} kg. Talk today to start a new streak!`;
    await admin.from("pig_pens").update({ kg: pen.kg, streak: 0, last_day: pen.last_day, updated_at: new Date().toISOString() }).eq("student_id", studentId);
  }
  return { pen, note };
}

const publicPen = (p: PenRow): Pen => ({
  pig_name: p.pig_name,
  kg: Number(p.kg),
  best_kg: Number(p.best_kg),
  talks: p.talks,
  week_gain: p.week_key === vnWeek() ? Number(p.week_gain) : 0,
  streak: p.streak,
  last_day: p.last_day,
  show_on_board: p.show_on_board,
});

/** Save one Pig Talk answer (migration 010, pig_answers). Never throws: the game goes on if this fails. */
async function keepAnswer(studentId: string, a: { slug: string; question: string; answer: string; spoken: boolean; delta: number; reply: unknown }) {
  try {
    const { error } = await createAdminClient()
      .from("pig_answers")
      .insert({ student_id: studentId, slug: a.slug.slice(0, 200), question: a.question.slice(0, 400), answer: a.answer.slice(0, 1200), spoken: a.spoken, delta: Number.isFinite(a.delta) ? a.delta : 0, reply: a.reply ?? null });
    if (error) console.error("Pig answer:", error.message);
  } catch (e) {
    console.error("Pig answer:", (e as Error).message);
  }
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return bad("Bad request.");
  }
  const settings = await getSettings();
  if (!settings.game.enabled) return bad("Pig Talk is resting right now. Please come back later.", 403);

  const me = await whoAmI();
  // Students waiting for approval play like guests (pig kept in the browser, not on the board).
  const student = me?.role === "student" && me.status === "active" ? me : null;
  const action = body.action ?? "state";

  if (action === "state") {
    const stories = await loadStories();
    const base = {
      signedIn: !!me,
      role: me?.role ?? null,
      ai: aiEnabled(),
      stories: stories.map((s) => ({ slug: s.slug, title: s.title, excerpt: s.excerpt, level: s.level, date: s.date })),
      defaultName: settings.game.pigName,
    };
    if (!student) return NextResponse.json({ ...base, pen: null, note: null });
    const { pen, note } = await loadPen(student.id, settings.game.pigName);
    return NextResponse.json({ ...base, pen: publicPen(pen), note });
  }

  if (action === "rename" || action === "visibility") {
    if (!student) return bad("Sign in as a student to save your pig.", 401);
    const { pen } = await loadPen(student.id, settings.game.pigName);
    const patch: Partial<PenRow> = {};
    if (action === "rename") {
      const name = clip(body.name, 24).trim();
      if (!name) return bad("Your pig needs a name.");
      patch.pig_name = name;
    } else patch.show_on_board = !!body.show;
    await createAdminClient()
      .from("pig_pens")
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq("student_id", student.id);
    return NextResponse.json({ pen: publicPen({ ...pen, ...patch }) });
  }

  // open / skip / answer: ask the coach
  const stories = await loadStories();
  const story = body.slug ? (stories.find((s) => s.slug === body.slug) ?? null) : null;
  const target = TARGETS.some((t) => t.code === body.target) ? (body.target as Target) : "B1";
  const history = (Array.isArray(body.history) ? body.history : [])
    .slice(-6)
    .map((h) => ({ role: h.role === "pig" ? ("pig" as const) : ("me" as const), text: clip(h.text, 600) }));
  let pen: PenRow | null = null;
  if (student) pen = (await loadPen(student.id, settings.game.pigName)).pen;
  const pigName = pen?.pig_name ?? (clip(body.guestName, 24).trim() || settings.game.pigName);

  const base = { pigName, target, story, history, turn: Math.max(0, Math.min(1000, Number(body.turn) || 0)) };

  if (action === "open" || action === "skip") {
    const reply = await coach({ ...base, kind: action, question: clip(body.question, 400) });
    return NextResponse.json({ reply, pen: pen ? publicPen(pen) : null });
  }

  if (action !== "answer") return bad("Unknown action.");
  const answer = clip(body.answer, 1200).trim();
  if (!answer) return bad("Say or type an answer first.");
  const question = clip(body.question, 400);
  if (!question) return bad("Start a topic first.");

  // Fair play for the leaderboard: a daily limit and no copy-paste farming
  let limitNote: string | null = null;
  let counts = !!pen;
  if (pen) {
    const today = vnDay();
    const used = pen.last_day === today ? pen.day_answers : 0;
    if (used >= settings.game.dailyLimit) {
      counts = false;
      limitNote = `That's ${settings.game.dailyLimit} answers today, so ${pen.pig_name} is full! Keep practising for fun; weight counts again tomorrow.`;
    } else if (pen.last_answer && pen.last_answer === fingerprint(answer)) {
      counts = false;
      limitNote = "Same answer as last time? Nice try! Only new answers make the pig grow.";
    }
  }

  const reply = await coach({
    ...base,
    kind: "answer",
    question,
    questionType: (["comprehension", "personal", "opinion"] as const).includes(body.questionType as QuestionType) ? body.questionType : "personal",
    answer,
    spoken: !!body.spoken,
    conf: typeof body.conf === "number" ? body.conf : null,
  });
  const delta = computeDelta(reply, !!body.spoken);

  if (pen && counts) {
    const today = vnDay();
    const dayAnswers = (pen.last_day === today ? pen.day_answers : 0) + 1;
    const next = feedPen(pen, delta);
    const row = {
      kg: next.kg,
      best_kg: next.best_kg,
      talks: next.talks,
      week_key: next.week_key,
      week_gain: next.week_gain,
      streak: next.streak,
      last_day: next.last_day,
      day_answers: dayAnswers,
      last_answer: fingerprint(answer),
      updated_at: new Date().toISOString(),
    };
    const admin = createAdminClient();
    await admin.from("pig_pens").update(row).eq("student_id", pen.student_id);
    if (dayAnswers === 1) await logStudy(admin, pen.student_id, "pig");
    pen = { ...pen, ...row };
  }
  // Keep every answer of a signed-in student (also ones that don't count for weight), for My work.
  if (pen) await keepAnswer(pen.student_id, { slug: story?.slug ?? "", question, answer, spoken: !!body.spoken, delta: counts ? delta : 0, reply });

  return NextResponse.json({ reply, delta: counts || !pen ? delta : 0, pen: pen ? publicPen(pen) : null, note: limitNote });
}
