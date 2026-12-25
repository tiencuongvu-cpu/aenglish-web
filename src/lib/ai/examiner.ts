/**
 * The AI examiner's marking model for Writing and Speaking (server only). Vu, 2026-12-17: "dựng mô
 * hình chuẩn nhất" (build the most accurate marking model).
 *
 * How a mark is made:
 * 1. SCORE: an examiner model reads the answer against the band descriptors and returns, for each
 *    criterion, quoted evidence, the reason for the band, what is missing for the next band, and the
 *    band (reason first, score second). The answer is small, so it fits every free model.
 * 2. SECOND OPINION: a different model scores the same answer independently. The two marks are
 *    combined (see combine()). If they differ by 2 bands on a criterion, or by 1 band or more
 *    overall, the mark is flagged so a teacher can check it.
 * 3. FEEDBACK: with the final bands fixed, a model writes the teaching feedback.
 * If no model answers, the caller falls back to its rule-based estimate.
 *
 * Free models: Google Gemini (GEMINI_API_KEY) first, then Groq (gpt-oss-120b). Second and third opinions
 * come from the other of those two, another Gemini model (EXAMINER_GEMINI_SECOND, default Flash-Lite;
 * Gemini 2.5 Flash was retired for new keys in Dec 2026) and a Groq model picked from the key's live list (EXAMINER_SECOND_MODEL to fix one).
 * Each model has its own free limits, so extra opinions do not slow down the first.
 */
import { GEMINI_BASE, geminiModel, pickGeminiModel } from "./chat";

export type ExProvider = { name: string; base: string; key: string; model: string; second?: boolean };
export type Bands<K extends string> = Record<K, number>;

const groqKey = () => process.env.WRITING_AI_API_KEY || process.env.AI_API_KEY || process.env.GROQ_API_KEY || process.env.GROQ || process.env.GROK || process.env.GROK_API_KEY || "";
const groqBase = () => (process.env.WRITING_AI_BASE_URL || process.env.AI_BASE_URL || "https://api.groq.com/openai/v1").replace(/\/+$/, "");

export function examinerProviders(geminiEnv?: string, groqEnv?: string): ExProvider[] {
  const out: ExProvider[] = [];
  const gemini = process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY || "";
  if (gemini) {
    out.push({ name: "gemini", base: GEMINI_BASE, key: gemini, model: geminiModel(geminiEnv) });
    // Another Gemini model as an independent examiner (its own free quota, and it is often free when
    // "flash-latest" answers 503 at busy times). A comma list in EXAMINER_GEMINI_SECOND; "0" turns it off.
    const gSecond = process.env.EXAMINER_GEMINI_SECOND ?? "gemini-flash-lite-latest";
    if (gSecond !== "0")
      for (const m of gSecond.split(",").map((x) => x.trim()).filter(Boolean))
        if (m !== geminiModel(geminiEnv)) out.push({ name: "gemini", base: GEMINI_BASE, key: gemini, model: m, second: true });
  }
  const groq = groqKey();
  if (groq) {
    out.push({ name: "groq", base: groqBase(), key: groq, model: groqEnv || "openai/gpt-oss-120b" });
    // Second-opinion models, tried in order (a comma list in EXAMINER_SECOND_MODEL; "0" turns it off).
    // Each has its own free per-minute limit; both take the ~7K-token scoring request.
    // Kimi K2 and Llama 3.3 70B were retired on the key (404, Dec 2026); without a setting the second
    // examiner is picked from the key's live model list (see secondOpinion).
    const second = process.env.EXAMINER_SECOND_MODEL ?? "";
    if (second !== "0")
      for (const m of second.split(",").map((x) => x.trim()).filter(Boolean)) out.push({ name: "groq", base: groqBase(), key: groq, model: m, second: true });
  }
  return out;
}

export const label = (p: ExProvider) => `${p.name}:${p.model}`;

// When a student was last marked: the calibration check waits so students keep the free quota (Vu, 25 Dec 2026).
let studentMarkAt = 0;
export const noteStudentMark = () => {
  studentMarkAt = Date.now();
};
export const lastStudentMark = () => studentMarkAt;

// Providers that answered "busy" (free quota) rest for a while; each model separately.
const paused = new Map<string, number>();
const unavailable = new Set<string>();
export const isResting = (p: ExProvider) => (paused.get(label(p)) ?? 0) > Date.now() || unavailable.has(label(p));
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Gemini models reason before answering; gpt-oss models too. Others ignore the setting, so it is only sent where it is known. */
function reasoningFor(p: ExProvider, effort: "low" | "medium") {
  if (p.name === "gemini") return { reasoning_effort: effort };
  if (/gpt-oss/.test(p.model)) return { reasoning_effort: "low" };
  return {};
}

/**
 * One JSON answer from one provider. Throws with a short reason. A "busy" answer that says to retry
 * within a minute is waited for once when `wait` is set (Groq counts tokens per minute).
 */
export async function callJson(p: ExProvider, system: string, user: string, opts: { maxTokens: number; effort?: "low" | "medium"; timeoutMs?: number; wait?: boolean }): Promise<{ data: unknown; model: string }> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch(`${p.base}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.key}` },
      body: JSON.stringify({
        model: p.model,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        response_format: { type: "json_object" },
        temperature: 0.2,
        max_tokens: opts.maxTokens,
        ...reasoningFor(p, opts.effort ?? "low"),
      }),
      signal: AbortSignal.timeout(opts.timeoutMs ?? 90_000),
    }).catch((e: Error) => {
      // Name the model, so the calibration page shows which one was too slow.
      throw new Error(`${label(p)}: ${e.name === "TimeoutError" ? "no answer in time" : e.message}`);
    });
    if (res.status === 503 || res.status === 529) {
      // "High demand" at busy times: one short wait and a second try, then let the model rest a minute.
      if (attempt === 0) {
        await sleep(4000);
        continue;
      }
      paused.set(label(p), Date.now() + 60_000);
      throw new Error(`${label(p)} is busy right now (${res.status})`);
    }
    if (res.status === 429) {
      const after = Number(res.headers.get("retry-after") ?? "");
      if (opts.wait && attempt === 0 && after > 0 && after <= 65) {
        await sleep(after * 1000 + 500);
        continue;
      }
      paused.set(label(p), Date.now() + (after > 0 && after < 3600 ? after * 1000 : 2 * 60_000));
      throw new Error(`${label(p)} is busy (free quota)`);
    }
    if (res.status === 404 || res.status === 400) {
      const body = (await res.text()).slice(0, 200);
      if (p.name === "gemini" && res.status === 404 && !p.second) {
        const m = await pickGeminiModel(p.key, p.model);
        if (m && m !== p.model) return callJson({ ...p, model: m }, system, user, opts);
      }
      // A model the key may not use (retired or not on this plan): stop trying it until restart.
      if (/model|not found|decommission|does not exist/i.test(body)) unavailable.add(label(p));
      throw new Error(`${label(p)} answered ${res.status}: ${body}`);
    }
    if (!res.ok) throw new Error(`${label(p)} answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
    const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = json.choices?.[0]?.message?.content ?? "";
    const start = text.indexOf("{");
    if (start < 0) throw new Error(`${label(p)} gave no JSON`);
    return { data: JSON.parse(text.slice(start, text.lastIndexOf("}") + 1)), model: label(p) };
  }
  throw new Error(`${label(p)} is busy (free quota)`);
}

/** Try providers in order; the first good answer wins. Throws with every reason if none answers. */
export async function firstAnswer<T>(list: ExProvider[], run: (p: ExProvider) => Promise<T>): Promise<{ value: T; provider: ExProvider; errors: string[] }> {
  const errors: string[] = [];
  for (const p of list) {
    try {
      return { value: await run(p), provider: p, errors };
    } catch (e) {
      errors.push((e as Error).message);
      console.error("AI examiner:", (e as Error).message);
    }
  }
  throw new Error(errors.join(" | ") || "No AI examiner is available.");
}

// Models on the Groq key, read once an hour, so a retired second-opinion model is replaced by itself.
let modelCache: { at: number; ids: string[] } | null = null;
async function groqModels(): Promise<string[]> {
  if (modelCache && Date.now() - modelCache.at < 3_600_000) return modelCache.ids;
  const key = groqKey();
  if (!key) return [];
  try {
    const res = await fetch(`${groqBase()}/models`, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(15_000) });
    const j = (await res.json()) as { data?: { id: string; active?: boolean }[] };
    const ids = (j.data ?? []).filter((m) => m.active !== false).map((m) => m.id);
    modelCache = { at: Date.now(), ids };
    return ids;
  } catch {
    return [];
  }
}
// Strongest first. Speech, safety and tool-only models are left out.
const SECOND_PREFERENCE = [/kimi-k2/i, /qwen3?-?(235|32)/i, /llama-4-maverick/i, /deepseek/i, /llama-3\.3-70b/i, /llama-4-scout/i, /gpt-oss-20b/i];
const NOT_CHAT = /whisper|tts|guard|playai|orpheus|compound|distil|embed/i;

/**
 * The second examiner: another model scores the same answer on its own. Tries the configured second
 * models and the first-choice models not used yet; if none answers, picks a model from the key's live
 * model list. Returns null with the reasons when nobody answered.
 */
export async function secondOpinion<T>(all: ExProvider[], used: ExProvider | ExProvider[], run: (p: ExProvider) => Promise<T>): Promise<{ value: T | null; errors: string[]; provider?: ExProvider }> {
  const usedList = Array.isArray(used) ? used : [used];
  const usedLabels = new Set(usedList.map(label));
  const first = usedList[0];
  const others = all.filter((x) => !usedLabels.has(label(x)) && !isResting(x));
  // Prefer a model in another per-minute bucket; the same Groq model would have to wait a minute.
  others.sort((a, b) => Number(!b.second) - Number(!a.second));
  const errors: string[] = [];
  for (const p of others) {
    try {
      return { value: await run(p), errors, provider: p };
    } catch (e) {
      errors.push((e as Error).message);
    }
  }
  const groq = all.find((x) => x.name === "groq");
  if (groq) {
    const tried = new Set([label(first), ...usedLabels, ...others.map(label)]);
    const ids = (await groqModels()).filter((id) => !NOT_CHAT.test(id));
    const picks = SECOND_PREFERENCE.flatMap((rx) => ids.filter((id) => rx.test(id))).filter((id, i, a) => a.indexOf(id) === i);
    for (const id of picks.slice(0, 3)) {
      const p: ExProvider = { ...groq, model: id, second: true };
      if (tried.has(label(p)) || isResting(p)) continue;
      try {
        return { value: await run(p), errors, provider: p };
      } catch (e) {
        errors.push((e as Error).message);
      }
    }
    if (!picks.length) errors.push(`no second model on the key (${ids.slice(0, 12).join(", ")})`);
  }
  return { value: null, errors };
}

export type MarkCheck = {
  /** Each examiner's bands, first one first. `errors`: language errors it listed that are really in the answer (Writing). */
  marks: { model: string; bands: Record<string, number>; overall: number; errors?: { gra: number; lex: number } }[];
  /** True when a third examiner decided between two who disagreed (the middle band of three is used). */
  third?: boolean;
  /** Writing: the bands before the error-based limits, and the limits that lowered a band. */
  raw?: { bands: Record<string, number>; overall: number };
  caps?: Record<string, number>;
  /** Why a measured limit lowered a band, in plain words (Speaking: "slow speech", "many long pauses"). */
  capWhy?: string;
  /** Writing: the lean taken off each examiner's bands before combining (see writingLean), by model. */
  lean?: Record<string, number>;
  /** Writing: language errors per 100 words (middle value of the examiners' verified lists). */
  rates?: { gra: number; lex: number; words: number };
  /** Why a model did not answer (busy, error), so the calibration page can show it. */
  notes?: string[];
  /** Both examiners agreed within half a band overall and one band on every criterion. */
  agreed: boolean;
  /** The examiners differed a lot: a teacher should look at this mark. */
  review: boolean;
};

/**
 * Combine two independent marks. Same band: that band. One band apart: the first (stronger) examiner's
 * band. Two apart: the band between them. Three or more apart: the first examiner's band. Two or more
 * bands apart on a criterion, or 1 band or more apart overall, flags the mark for a teacher.
 */
/**
 * Two examiners, one result. Each criterion keeps the examiners' shared band, or their average when it is a whole
 * band; when they are half a band apart the lower band is shown (the AI examiners lean slightly generous).
 * The overall band is worked out from the exact averages, so both examiners count equally, as with a second
 * marking. Calibration v4c (25 answers with known bands): this way MAE 0.50 and 20/25 within half a band,
 * against MAE 0.60 and 16/25 when the first examiner's band was kept.
 * `review` flags answers where the examiners are a whole band or more apart, for a teacher to look at.
 */
export function combine<K extends string>(keys: readonly K[], a: Bands<K>, b: Bands<K> | null, overallOf: (x: Bands<K>) => number): { bands: Bands<K>; overall: number; review: boolean; agreed: boolean; mean: Bands<K> } {
  if (!b) return { bands: a, overall: overallOf(a), review: false, agreed: false, mean: a };
  const out = {} as Bands<K>;
  const mean = {} as Bands<K>;
  let big = false;
  for (const k of keys) {
    if (Math.abs(b[k] - a[k]) >= 2) big = true;
    mean[k] = (a[k] + b[k]) / 2;
    out[k] = Math.floor(mean[k]);
  }
  const oa = overallOf(a);
  const ob = overallOf(b);
  const review = big || Math.abs(oa - ob) >= 1;
  return { bands: out, overall: overallOf(mean), review, agreed: !review && Math.abs(oa - ob) <= 0.5, mean };
}

/**
 * Each AI examiner's usual lean on Writing, in bands (positive = marks too high), measured on the
 * calibration answers (16-24 Dec 2026, about 135 marks): gpt-oss-120b about +0.5 (77 marks), gpt-oss-20b
 * 0.00 (46), Gemini Flash +0.9 (5), Flash-Lite +0.7 (14); the small samples are pulled toward 0. The lean is
 * taken off each examiner's bands before they are combined, like examiner standardisation. Tested with
 * each answer left out of the measurement: same band as intended 27% -> 32%, within half a band 68% -> 76%.
 * Speaking uses it too (see speakingLean). WRITING_LEAN=0 turns it off.
 */
const WRITING_LEAN: [RegExp, number][] = [
  [/gpt-oss-120b/, 0.45],
  [/gemini-flash-latest|gemini-flash-lite/, 0.6],
];
export function writingLean(model: string): number {
  if (process.env.WRITING_LEAN === "0") return 0;
  return WRITING_LEAN.find(([rx]) => rx.test(model))?.[1] ?? 0;
}

/**
 * Speaking uses the same examiner lean (calibration 24 Dec 2026, 23 stored performances: the overall was on
 * average 0.43 band too high and within half a band only 52% of the time; with the lean taken off Fluency,
 * Vocabulary and Grammar it was 0.11 too high and within half a band 87% of the time). Pronunciation gets no
 * lean, because the examiners do not mark it high. SPEAKING_LEAN=0 turns it off.
 */
export function speakingLean(model: string, criterion: string): number {
  if (process.env.SPEAKING_LEAN === "0" || criterion === "pr") return 0;
  return WRITING_LEAN.find(([rx]) => rx.test(model))?.[1] ?? 0;
}

/** A student waits for the mark, so the third examiner is asked only if the first two answered within 45 seconds. */
export const THIRD_TIME_LIMIT = 45_000;

/**
 * Should a third examiner decide? Yes when the first two are a whole band or more apart overall, or two
 * bands apart on any criterion (calibration v4: these were the answers with the biggest errors).
 */
export function needThird<K extends string>(keys: readonly K[], a: Bands<K>, b: Bands<K> | null, overallOf: (x: Bands<K>) => number) {
  if (!b) return false;
  return Math.abs(overallOf(a) - overallOf(b)) >= 1 || keys.some((k) => Math.abs(a[k] - b[k]) >= 2);
}

/**
 * Two or three examiners, one result. With two: combine(). With three: the middle band on each criterion,
 * so one examiner who is far off cannot pull the mark. `review` still flags marks where the examiners were
 * far apart (1.5 bands overall, or 3 on a criterion) for a teacher to look at.
 */
export function combineMarks<K extends string>(keys: readonly K[], marks: Bands<K>[], overallOf: (x: Bands<K>) => number) {
  if (marks.length < 3) return combine(keys, marks[0], marks[1] ?? null, overallOf);
  const mid = {} as Bands<K>;
  let far = false;
  for (const k of keys) {
    const v = marks.map((m) => m[k]).sort((x, y) => x - y);
    mid[k] = v[1];
    if (v[2] - v[0] >= 3) far = true;
  }
  const overalls = marks.map(overallOf);
  const spread = Math.max(...overalls) - Math.min(...overalls);
  const review = far || spread >= 1.5;
  return { bands: mid, overall: overallOf(mid), review, agreed: false, mean: mid };
}

/** Clamp a model's band to a whole number 0–9. */
export const toBand = (n: unknown) => {
  const v = Number(n);
  return Number.isFinite(v) ? Math.max(0, Math.min(9, Math.round(v - 0.01))) : NaN;
};
