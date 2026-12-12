"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { takeBudget } from "@/lib/ai/chat";
import { DEMO } from "@/lib/demo/mode";
import { GEN_LEVELS, PracticeSchema, ReadingSchema, StorySchema, renderLesson, type GenInput, type Practice, type Reading, type Story } from "@/lib/lesson-gen/format";
import { generatePractice, generateReading, generateStory, lessonAiReady, lessonDailyLimit, suggestTopicIdeas, type StepResult } from "@/lib/lesson-gen/generate";
import { slugify } from "@/lib/posts";
import { createClient } from "@/lib/supabase/server";

/** Same check as adminCtx() in actions.ts: signed in and the admin. */
async function adminCtx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (p?.role !== "admin") throw new Error("Only the admin can do this.");
  return { supabase, userId: user.id };
}

const InputSchema = z.object({
  type: z.enum(["news", "topic"]),
  level: z.enum(GEN_LEVELS),
  topic: z.string().trim().min(3, "Please type a topic or news idea.").max(300),
  facts: z.string().max(8000).default(""),
  source: z.string().trim().max(300).default(""),
});

/** Titles of the lessons we already have (site + 2026 archive), to avoid repeating topics. */
async function usedTitles(supabase: Awaited<ReturnType<typeof createClient>>) {
  const { data } = await supabase.from("posts").select("title").eq("kind", "news").limit(1000);
  const { NEWS_2026 } = await import("@/lib/content/news-2026");
  return [...new Set([...((data ?? []) as { title: string }[]).map((r) => r.title), ...NEWS_2026.map((l) => l.title)])];
}

const STOP = new Set("the a an of in on and or to for is are why how what with from by at new our your their it its be can do does".split(" "));
const keyWords = (s: string) => new Set(s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(" ").filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.replace(/s$/, "")));
function similar(topic: string, titles: string[]) {
  const t = keyWords(topic);
  if (!t.size) return [];
  return titles.filter((title) => {
    const k = keyWords(title);
    const shared = [...t].filter((w) => k.has(w)).length;
    return shared >= 2 || (shared === 1 && t.size === 1);
  });
}

const demoOnly = () => DEMO && !lessonAiReady();
type Step = "story" | "reading" | "practice";

/** One step of making a lesson. The page calls story → reading → practice, then saveGeneratedLesson. */
export async function runLessonStep(step: Step, raw: GenInput, story?: Story): Promise<StepResult<Story | Reading | Practice>> {
  const { supabase } = await adminCtx();
  const parsed = InputSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form." };
  const input = parsed.data as GenInput;

  if (demoOnly()) {
    const s = await import("@/lib/lesson-gen/sample");
    await new Promise((r) => setTimeout(r, 900));
    const data = step === "story" ? s.SAMPLE_STORY : step === "reading" ? s.SAMPLE_READING : s.SAMPLE_PRACTICE;
    return { ok: true, data, notes: step === "story" ? ["Demo mode: this is a ready-made sample, not a real AI answer."] : [], model: "demo sample" };
  }
  if (!lessonAiReady()) return { ok: false, error: "No free AI key is set on the server. Add GROK (Groq) or GEMINI_API_KEY in Hostinger's environment variables." };

  if (step === "story") {
    if (!takeBudget("lesson", lessonDailyLimit())) return { ok: false, error: `Today's limit of ${lessonDailyLimit()} AI lessons is used up (it keeps the free AI free for marking). Try again tomorrow.` };
    const r = await generateStory(input);
    if (r.ok) {
      const twins = similar(`${input.topic} ${r.data.title}`, await usedTitles(supabase));
      if (twins.length) r.notes.unshift(`A similar lesson may already exist: ${twins.slice(0, 3).map((t) => `“${t}”`).join(", ")}.`);
    }
    return r;
  }
  const s = StorySchema.safeParse(story);
  if (!s.success) return { ok: false, error: "The story is missing. Please start again." };
  return step === "reading" ? generateReading(input, s.data) : generatePractice(input, s.data);
}

export async function suggestLessonTopics(level: string, type: string): Promise<{ ideas: string[] } | { wait: number; error: string } | { error: string }> {
  const { supabase } = await adminCtx();
  if (demoOnly()) return { ideas: (await import("@/lib/lesson-gen/sample")).SAMPLE_TOPICS };
  if (!lessonAiReady()) return { error: "No free AI key is set on the server." };
  return suggestTopicIdeas(level, type, await usedTitles(supabase));
}

/** Saves the finished lesson as a DRAFT and returns its id, so it opens in the post editor. */
export async function saveGeneratedLesson(raw: GenInput, story: Story, reading: Reading, practice: Practice): Promise<{ id: string } | { error: string }> {
  const { supabase, userId } = await adminCtx();
  const input = InputSchema.safeParse(raw);
  const s = StorySchema.safeParse(story);
  const r = ReadingSchema.safeParse(reading);
  const p = PracticeSchema.safeParse(practice);
  if (!input.success || !s.success || !r.success || !p.success) return { error: "Something in the draft was not complete. Please make it again." };
  const body = renderLesson(input.data as GenInput, s.data, r.data, p.data);
  const vn = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 7);
  let slug = slugify(`${vn}-${s.data.title}`);
  const { data: clash } = await supabase.from("posts").select("id").eq("slug", slug).maybeSingle();
  if (clash) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
  const { data, error } = await supabase
    .from("posts")
    .insert({ kind: "news", title: s.data.title, slug, excerpt: s.data.excerpt, body, level: input.data.level, published: false, published_at: null, author_id: userId })
    .select("id")
    .single();
  if (error) return { error: `Could not save the draft: ${error.message}` };
  revalidatePath("/admin", "layout");
  return { id: (data as { id: string }).id };
}
