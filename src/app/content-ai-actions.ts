"use server";
import { getPricing } from "@/lib/course/pricing-server";
import { priceFacts, priceTokens } from "@/lib/course/pricing";
import { toTokens } from "@/lib/course/price-tokens";

/**
 * The one server action behind every "✨ Write with AI" button (AiWriter, AiTextHelper).
 * Admin and approved teachers only; site text and message replies are admin only; a note to a
 * student only for a teacher of that student. Returns a draft to look at: nothing is saved,
 * published or sent here.
 */
import { MESSAGE_TOPICS } from "@/lib/content/site";
import { getSettings } from "@/lib/content/settings";
import { testCounts } from "@/lib/ielts-tests/ready";
import {
  draftNote,
  draftPromo,
  draftReply,
  draftSiteText,
  improveText,
  IMPROVE_MAX,
  writePost,
  type AiDraft,
  type ImproveHow,
  type Length,
  type NoteKind,
  type PromoDraft,
  type StudentFacts,
  type Tone,
} from "@/lib/content-ai";
import { firstName } from "@/lib/format";
import { isCourse, isSkill, isType } from "@/lib/tips/taxonomy";
import type { ProgressSummary } from "@/lib/progress/summary";
import { loadStudyStats } from "@/lib/progress/study";
import { createClient } from "@/lib/supabase/server";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://aenglish.online").replace(/\/$/, "");

export type AiRequest =
  | { op: "write"; kind: "blog" | "shoutout"; brief: string; level?: string; length?: Length; tone?: Tone; tip?: { skill?: string; type?: string; course?: string } }
  | { op: "improve"; how: ImproveHow; text: string; lessonFormat: boolean; level?: string; what?: string }
  | { op: "note"; studentId: string; noteKind: NoteKind; brief?: string; current?: string }
  | { op: "site"; section: string; label: string; current: string; brief?: string; short: boolean; context?: string }
  | { op: "reply"; messageId: string; brief?: string; current?: string };

export type AiResponse = ({ ok: true } & AiDraft) | { ok: false; error: string };

/** Signed in, active, teacher or admin. */
async function writerCtx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role, status, full_name").eq("id", user.id).single();
  if (!p || !["teacher", "admin"].includes(p.role) || p.status !== "active") throw new Error("Only approved teachers can use the AI writer.");
  return { supabase, userId: user.id, isAdmin: p.role === "admin", name: String(p.full_name ?? "") };
}

const s = (v: unknown, n: number) => String(v ?? "").slice(0, n);
const oneOf = <T extends string>(v: unknown, list: readonly T[], d: T): T => (list.includes(v as T) ? (v as T) : d);
const level = (v: unknown) => {
  const t = s(v, 12).trim();
  return /^(A1|A2|B1|B2|C1|C2)([–-](A1|A2|B1|B2|C1|C2))?$/.test(t) ? t : undefined;
};

export async function aiContent(req: AiRequest): Promise<AiResponse> {
  let ctx: Awaited<ReturnType<typeof writerCtx>>;
  try {
    ctx = await writerCtx();
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
  try {
    switch (req?.op) {
      case "write": {
        const brief = s(req.brief, 1500).trim();
        const tip =
          req.kind === "blog" && req.tip
            ? {
                skill: isSkill(req.tip.skill) ? req.tip.skill : undefined,
                type: isType(req.tip.type) ? req.tip.type : undefined,
                course: isCourse(req.tip.course) ? req.tip.course : undefined,
              }
            : undefined;
        const tipChosen = !!(tip && (tip.type || tip.skill));
        if (brief.length < 8 && !tipChosen) return { ok: false, error: req.kind === "shoutout" ? "Write a few facts about the student first (who, what they achieved, how)." : "Tell the AI what to write about first (one sentence is enough)." };
        const kind = oneOf(req.kind, ["blog", "shoutout"] as const, "blog");
        return { ok: true, ...(await writePost({ kind, brief, level: level(req.level), length: oneOf(req.length, ["short", "medium", "long"] as const, "medium"), tone: oneOf(req.tone, ["friendly", "neutral", "fun", "serious"] as const, "friendly"), tip: tipChosen ? tip : undefined })) };
      }
      case "improve": {
        const text = String(req.text ?? "");
        if (!text.trim()) return { ok: false, error: "There is no text to improve yet." };
        if (text.length > IMPROVE_MAX) return { ok: false, error: `This text is long (${text.length.toLocaleString("en-GB")} characters). Select one part of it (for example one section, up to ${IMPROVE_MAX.toLocaleString("en-GB")} characters) and press Improve again.` };
        return { ok: true, ...(await improveText({ how: oneOf(req.how, ["rewrite", "shorten", "grammar", "simpler"] as const, "rewrite"), text, lessonFormat: !!req.lessonFormat, level: level(req.level), what: s(req.what, 80) || undefined })) };
      }
      case "note":
        return await noteDraft(ctx, req);
      case "site": {
        if (!ctx.isAdmin) return { ok: false, error: "Only the admin can change the site text." };
        return { ok: true, ...(await draftSiteText({ section: s(req.section, 80), label: s(req.label, 160), current: s(req.current, 2000), brief: s(req.brief, 400), short: !!req.short, context: s(req.context, 800) })) };
      }
      case "reply":
        return await replyDraft(ctx, req);
      default:
        return { ok: false, error: "Unknown request." };
    }
  } catch (e) {
    console.error("aiContent:", (e as Error).message);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

async function noteDraft(ctx: Awaited<ReturnType<typeof writerCtx>>, req: Extract<AiRequest, { op: "note" }>): Promise<AiResponse> {
  const id = s(req.studentId, 40);
  // RLS: a teacher only sees the profiles of students in their own classes (the admin sees all).
  const { data: st } = await ctx.supabase.from("profiles").select("id, full_name, role").eq("id", id).maybeSingle();
  if (!st || st.role !== "student") return { ok: false, error: "This student is not in your classes." };
  const [{ data: sum }, { data: w }, { data: sp }, { data: lr }, stats] = await Promise.all([
    ctx.supabase.from("progress_summaries").select("summary").eq("student_id", id).maybeSingle(),
    ctx.supabase.from("writing_attempts").select("overall").eq("user_id", id).order("created_at", { ascending: false }).limit(3),
    ctx.supabase.from("speaking_attempts").select("overall").eq("user_id", id).order("created_at", { ascending: false }).limit(3),
    ctx.supabase.from("lesson_results").select("title, score, total, updated_at").eq("student_id", id).order("updated_at", { ascending: false }).limit(50),
    loadStudyStats(ctx.supabase, [id]),
  ]);
  const summary = (sum?.summary ?? null) as ProgressSummary | null;
  const lessons = (lr ?? []) as { title: string; score: number; total: number }[];
  const pcts = lessons.filter((l) => Number(l.total) > 0).map((l) => (Number(l.score) / Number(l.total)) * 100);
  const st7 = stats.get(id);
  const facts: StudentFacts = {
    first: firstName(st.full_name),
    headline: summary?.headline,
    strengths: summary?.strengths ?? [],
    weaknesses: summary?.weaknesses ?? [],
    nextSteps: summary?.next_steps ?? [],
    writing: (w ?? []).map((r) => Number(r.overall)).filter((n) => !Number.isNaN(n)),
    speaking: (sp ?? []).map((r) => Number(r.overall)).filter((n) => !Number.isNaN(n)),
    lessons: { done: lessons.length, avgPct: pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : null, latest: lessons[0]?.title ?? null },
    week: { days: st7 ? st7.weekDays.filter(Boolean).length : 0, streak: st7?.streak ?? 0 },
  };
  return { ok: true, ...(await draftNote(oneOf(req.noteKind, ["praise", "advice", "reminder"] as const, "advice"), facts, s(req.brief, 400), s(req.current, 2000))) };
}

async function replyDraft(ctx: Awaited<ReturnType<typeof writerCtx>>, req: Extract<AiRequest, { op: "reply" }>): Promise<AiResponse> {
  if (!ctx.isAdmin) return { ok: false, error: "Only the admin can answer messages." };
  const { data: m } = await ctx.supabase.from("messages").select("name, topic, body").eq("id", s(req.messageId, 40)).maybeSingle();
  if (!m) return { ok: false, error: "Message not found." };
  const topics = Object.fromEntries(MESSAGE_TOPICS) as Record<string, string>;
  const settings = await getSettings();
  const facts = [
    `Courses: ${settings.levels.map((l) => `${l.code} ${l.name}`).join(", ")}.`,
    settings.contact.hours && `Opening hours: ${settings.contact.hours}.`,
    `Free level check: ${SITE}/level-test. Free News Lessons: ${SITE}/library. Courses page: ${SITE}/courses.`,
  ]
    .filter(Boolean)
    .join(" ");
  return {
    ok: true,
    ...(await draftReply({ name: String(m.name ?? ""), topic: topics[m.topic] ?? String(m.topic ?? ""), message: String(m.body ?? ""), brief: s(req.brief, 500), current: s(req.current, 3000), signer: ctx.name || "Aenglish", facts }, SITE)),
  };
}

export type PromoResponse = { ok: true; ai: boolean; draft: PromoDraft | null; notes: string[] } | { ok: false; error: string };

/** "✨ Write the banner with AI" in Admin > Site text > Top page advertisement. Admin only; returns a draft, saves nothing. */
export async function aiPromo(brief: string, current: string): Promise<PromoResponse> {
  let ctx: Awaited<ReturnType<typeof writerCtx>>;
  try {
    ctx = await writerCtx();
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
  if (!ctx.isAdmin) return { ok: false, error: "Only the admin can change the site text." };
  const b = s(brief, 600).trim();
  if (b.length < 8) return { ok: false, error: "Write one sentence about what the banner should promote first." };
  const c = testCounts();
  const pricing = await getPricing();
  const facts = [
    `Members (joining is free) can take full Academic IELTS practice tests online: ${c.reading} Reading tests, ${c.listening} Listening tests and many full mock tests (more are added over time, so never give a number for the mock tests).`,
    "Each Reading and Listening test has 40 questions and real exam timing; the band score appears the moment you finish; every answer is explained with the exact words from the passage or recording; results are saved on a progress dashboard.",
    "Members also get the Academic IELTS books (Writing, Speaking, Vocabulary, Grammar, Listening, Reading) and two new News Lessons (English through today's news) every week, from A1 to C2.",
    priceFacts(pricing),
  ].join(" ");
  try {
    const r = await draftPromo({ brief: b, current: s(current, 900), facts });
    // Prices and offer words go back in as codes, so the banner keeps following Prices and offers after it is saved.
    const t = priceTokens(pricing);
    if (r.draft) {
      const d = r.draft;
      r.draft = { ...d, badge: toTokens(d.badge, t), title: toTokens(d.title, t), highlight: toTokens(d.highlight, t), text: toTokens(d.text, t), points: d.points.map((x) => toTokens(x, t)) };
    }
    return { ok: true, ...r };
  } catch (e) {
    console.error("aiPromo:", (e as Error).message);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}
