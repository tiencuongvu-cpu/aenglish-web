/**
 * Shared, free AI access for Speaking marking and progress summaries (server only).
 * Same providers as the Writing marker: Google Gemini (GEMINI_API_KEY) first, then Groq
 * (the key Pig Talk uses, e.g. env GROK). Both speak the OpenAI chat format and return JSON.
 * Each feature has its own daily budget so one cannot use up the free quota of another.
 */
import type { ZodType } from "zod";

export type Provider = { name: string; base: string; key: string; model: string; maxTokens: number };

export const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/openai";
let geminiPicked: string | null = null;

/** The Gemini model to use: the env setting, else one picked after Google retired a model, else Google's "latest Flash" name. */
export const geminiModel = (env?: string) => env || geminiPicked || "gemini-flash-latest";

/**
 * Google retires older models for new keys (a 404 "no longer available"). Then look up the models this key
 * may use and pick the newest Flash model (Lite only if there is no full Flash). Remembered until restart.
 */
export async function pickGeminiModel(key: string, failed: string): Promise<string | null> {
  try {
    const res = await fetch(`${GEMINI_BASE}/models`, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(15_000) });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: { id?: string }[] };
    const ids = (json.data ?? []).map((m) => String(m.id ?? "").replace(/^models\//, "")).filter((id) => id && id !== failed);
    const ver = (id: string) => Number(id.match(/^gemini-(\d+(?:\.\d+)?)-/)?.[1] ?? 0);
    const full = ids.filter((id) => /^gemini-\d+(\.\d+)?-flash$/.test(id)).sort((a, b) => ver(b) - ver(a));
    const lite = ids.filter((id) => /^gemini-\d+(\.\d+)?-flash-lite$/.test(id)).sort((a, b) => ver(b) - ver(a));
    const pick = full[0] ?? (ids.includes("gemini-flash-latest") ? "gemini-flash-latest" : null) ?? lite[0] ?? null;
    if (pick) {
      geminiPicked = pick;
      console.error(`AI: Gemini model ${failed} is not available, now using ${pick}.`);
    }
    return pick;
  } catch {
    return null;
  }
}

export function aiProviders(maxTokens: { gemini: number; groq: number }): Provider[] {
  const out: Provider[] = [];
  const gemini = process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY || "";
  if (gemini)
    out.push({ name: "gemini", base: GEMINI_BASE, key: gemini, model: geminiModel(process.env.WRITING_GEMINI_MODEL), maxTokens: maxTokens.gemini });
  const groq = process.env.WRITING_AI_API_KEY || process.env.AI_API_KEY || process.env.GROQ_API_KEY || process.env.GROQ || process.env.GROK || process.env.GROK_API_KEY || "";
  if (groq)
    out.push({
      name: "groq",
      base: (process.env.WRITING_AI_BASE_URL || process.env.AI_BASE_URL || "https://api.groq.com/openai/v1").replace(/\/+$/, ""),
      key: groq,
      model: process.env.WRITING_AI_MODEL || "openai/gpt-oss-120b",
      maxTokens: maxTokens.groq,
    });
  return out;
}

const budgets = new Map<string, { day: string; used: number }>();
const paused = new Map<string, number>();
const vnDay = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);

/** Take one unit of a feature's daily budget; false when it is used up. */
export function takeBudget(feature: string, limit: number) {
  const day = vnDay();
  const b = budgets.get(feature);
  const cur = b && b.day === day ? b : { day, used: 0 };
  if (cur.used >= limit) return false;
  cur.used++;
  budgets.set(feature, cur);
  return true;
}
export const budgetUsed = (feature: string) => (budgets.get(feature)?.day === vnDay() ? budgets.get(feature)!.used : 0);

/** Ask each provider in turn for a JSON answer that passes the schema. Returns null if none could. */
export async function askJson<T>(opts: { feature: string; system: string; user: string; schema: ZodType<T>; providers: Provider[]; timeoutMs?: number }): Promise<{ data: T; model: string } | null> {
  const queue = [...opts.providers];
  const retried = new Set<string>();
  while (queue.length) {
    const p = queue.shift()!;
    if ((paused.get(p.name) ?? 0) > Date.now()) continue;
    try {
      const res = await fetch(`${p.base}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.key}` },
        body: JSON.stringify({
          model: p.model,
          messages: [
            { role: "system", content: opts.system },
            { role: "user", content: opts.user },
          ],
          response_format: { type: "json_object" },
          temperature: 0.2,
          reasoning_effort: "low",
          max_tokens: p.maxTokens,
        }),
        signal: AbortSignal.timeout(opts.timeoutMs ?? 75_000),
      });
      if (res.status === 429) {
        paused.set(p.name, Date.now() + 2 * 60_000);
        throw new Error(`${p.name} is busy (free quota)`);
      }
      if (res.status === 404 && p.name === "gemini" && !retried.has(p.name)) {
        retried.add(p.name);
        const m = await pickGeminiModel(p.key, p.model);
        if (m && m !== p.model) {
          queue.unshift({ ...p, model: m });
          continue;
        }
      }
      if (!res.ok) throw new Error(`${p.name} answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
      const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const text = json.choices?.[0]?.message?.content ?? "";
      const data = opts.schema.parse(JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)));
      return { data, model: `${p.name}:${p.model}` };
    } catch (e) {
      console.error(`AI (${opts.feature}):`, (e as Error).message);
    }
  }
  return null;
}
