"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { takeBudget } from "@/lib/ai/chat";
import { DEMO } from "@/lib/demo/mode";
import { IELTS_TAG } from "@/lib/ielts-custom";
import { assemble, itemWarnings, readImages, runStep, STEPS, type GenInput, type ReadResult, type StepName, type StepResult } from "@/lib/ielts-gen/generate";
import { kindOfId, schemaFor, type ItemKind } from "@/lib/ielts-gen/schemas";
import { lessonAiReady } from "@/lib/lesson-gen/generate";
import { slugify } from "@/lib/posts";
import { createClient } from "@/lib/supabase/server";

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

const dailyLimit = () => Number(process.env.IELTS_AI_DAILY_LIMIT ?? 10) || 0;
const demoOnly = () => DEMO && !lessonAiReady();

const InputSchema = z.object({
  kind: z.enum(["t1", "t2", "p1", "p2"]),
  question: z.string().trim().min(8, "Please type the question (or read it from a photo first).").max(4000),
  data: z.string().max(6000).default(""),
  notes: z.string().max(1000).default(""),
});

function refresh(id?: string) {
  revalidateTag(IELTS_TAG);
  revalidatePath("/admin/ielts", "layout");
  revalidatePath("/writing", "layout");
  revalidatePath("/speaking", "layout");
  if (id) revalidatePath(`/admin/ielts/${id}`);
}

/** Step 0 (optional): read the question and the chart data from photos or scans. */
export async function readIeltsImages(kind: ItemKind, images: string[], typed: string): Promise<ReadResult> {
  await adminCtx();
  const list = images.filter((x) => /^data:image\/(png|jpe?g|webp);base64,/.test(x)).slice(0, 3);
  if (!list.length) return { ok: false, error: "Please add a photo (JPG or PNG)." };
  if (list.some((x) => x.length > 2_800_000)) return { ok: false, error: "A photo is too big. Please use a smaller one." };
  if (demoOnly()) {
    await new Promise((r) => setTimeout(r, 800));
    return {
      ok: true,
      model: "demo sample",
      notes: "Demo mode: this is a ready-made example, not a real reading of your photo.",
      question: kind === "t1" ? "The bar chart below shows the percentage of households in one city that recycled four types of waste in 2010 and 2020." : "Some people think that every young person should do a year of community service before university.\n\nTo what extent do you agree or disagree?",
      data: kind === "t1" ? "Bar chart, unit: % of households. Categories: paper, glass, plastic, food waste. 2010: 45, 30, 20, 5. 2020: 70, 55, 60, 35." : "",
    };
  }
  return readImages(kind, list, typed);
}

/** One AI step of making an item (the admin page runs them in order; see STEPS). */
export async function runIeltsStep(raw: GenInput, step: StepName, done: Partial<Record<StepName, Record<string, unknown>>>): Promise<StepResult> {
  await adminCtx();
  const parsed = InputSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form." };
  const input = parsed.data as GenInput;
  if (!STEPS[input.kind].some((s) => s.step === step)) return { ok: false, error: "Unknown step." };
  if (demoOnly()) {
    await new Promise((r) => setTimeout(r, 700));
    const { demoStep } = await import("@/lib/ielts-gen/sample");
    return demoStep(input, step);
  }
  if (!lessonAiReady()) return { ok: false, error: "No free AI key is set on the server. Add GROK (Groq) or GEMINI_API_KEY in Hostinger's environment variables." };
  if (step === "frame" && !takeBudget("ielts-item", dailyLimit()))
    return { ok: false, error: `Today's limit of ${dailyLimit()} AI questions is used up (it keeps the free AI free for marking). Try again tomorrow.` };
  return runStep(input, step, done);
}

/** Save the finished item as a DRAFT and open its review page. */
export async function saveIeltsDraft(raw: GenInput, done: Partial<Record<StepName, Record<string, unknown>>>): Promise<{ id: string } | { error: string }> {
  const { supabase, userId } = await adminCtx();
  const parsed = InputSchema.safeParse(raw);
  if (!parsed.success) return { error: "The form is not complete." };
  const input = parsed.data as GenInput;
  const title = String(done.frame?.title ?? "question");
  const id = `${input.kind}-x-${slugify(title).slice(0, 40).replace(/-+$/, "") || "item"}-${Date.now().toString(36).slice(-4)}`;
  const item = assemble(input.kind, id, done);
  const ok = schemaFor(input.kind).safeParse(item);
  if (!ok.success) {
    const where = ok.error.issues.slice(0, 3).map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    return { error: `Some parts are missing or too short (${where}). Please make it again.` };
  }
  const { error } = await supabase.from("ielts_items").insert({
    id,
    kind: input.kind.startsWith("t") ? "writing" : "speaking",
    part: input.kind.endsWith("1") ? 1 : 2,
    title: ok.data.title,
    data: ok.data,
    published: false,
    source_note: [input.question, input.data].filter(Boolean).join("\n\n").slice(0, 4000),
    created_by: userId,
  });
  if (error) return { error: /relation|does not exist|schema cache/i.test(error.message) ? "The database table is missing: please run migration 009 in Supabase first." : `Could not save: ${error.message}` };
  refresh();
  return { id };
}

export async function setIeltsPublished(id: string, publish: boolean) {
  const { supabase } = await adminCtx();
  const { data: row } = await supabase.from("ielts_items").select("data").eq("id", id).maybeSingle();
  if (!row) throw new Error("Question not found.");
  const kind = kindOfId(id);
  if (publish && (!kind || !schemaFor(kind).safeParse(row.data).success)) throw new Error("This question is not complete, so it cannot be published. Fix it in 'Edit everything' first.");
  const now = new Date().toISOString();
  await supabase.from("ielts_items").update({ published: publish, published_at: publish ? now : null, updated_at: now }).eq("id", id);
  refresh(id);
}

export async function deleteIeltsItem(id: string) {
  const { supabase } = await adminCtx();
  await supabase.from("ielts_items").delete().eq("id", id);
  refresh();
  redirect("/admin/ielts?deleted=1");
}

/** Save the admin's edits (the whole item as JSON, or single text fields). The item must stay valid. */
export async function saveIeltsJson(id: string, _prev: unknown, formData: FormData): Promise<{ ok?: string; error?: string; warnings?: string[] }> {
  const { supabase } = await adminCtx();
  const kind = kindOfId(id);
  if (!kind) return { error: "Unknown question." };
  let value: unknown;
  try {
    value = JSON.parse(String(formData.get("json") ?? ""));
  } catch (e) {
    return { error: `This is not valid JSON: ${(e as Error).message}` };
  }
  const ok = schemaFor(kind).safeParse({ ...(value as object), id });
  if (!ok.success) return { error: ok.error.issues.slice(0, 4).map((i) => `${i.path.join(".")}: ${i.message}`).join(" · ") };
  const { error } = await supabase.from("ielts_items").update({ data: ok.data, title: ok.data.title, updated_at: new Date().toISOString() }).eq("id", id);
  if (error) return { error: error.message };
  refresh(id);
  return { ok: "Saved.", warnings: itemWarnings(ok.data as Record<string, unknown>) };
}

/** Quick edit of the most common text fields without touching JSON. */
export async function saveIeltsText(id: string, _prev: unknown, formData: FormData): Promise<{ ok?: string; error?: string }> {
  const { supabase } = await adminCtx();
  const kind = kindOfId(id);
  if (!kind) return { error: "Unknown question." };
  const { data: row } = await supabase.from("ielts_items").select("data").eq("id", id).maybeSingle();
  if (!row) return { error: "Question not found." };
  const item = structuredClone(row.data) as Record<string, unknown>;
  for (const [k, v] of formData.entries()) {
    if (typeof v !== "string" || k.startsWith("$")) continue;
    // keys look like "title", "prompt", "samples.0.text", "questions.2.sample2", "part3.1.sample"
    const path = k.split(".");
    let cur: Record<string, unknown> | unknown[] = item;
    for (let i = 0; i < path.length - 1; i++) cur = (cur as Record<string, unknown>)[path[i]] as Record<string, unknown>;
    if (cur && typeof cur === "object") (cur as Record<string, unknown>)[path[path.length - 1]] = v.replace(/\r\n/g, "\n").trim();
  }
  const ok = schemaFor(kind).safeParse(item);
  if (!ok.success) return { error: ok.error.issues.slice(0, 4).map((i) => `${i.path.join(".")}: ${i.message}`).join(" · ") };
  await supabase.from("ielts_items").update({ data: ok.data, title: ok.data.title, updated_at: new Date().toISOString() }).eq("id", id);
  refresh(id);
  return { ok: "Saved." };
}
