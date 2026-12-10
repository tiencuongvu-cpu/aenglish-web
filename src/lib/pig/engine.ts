/**
 * Pig Talk: shared rules (used by the browser and the server).
 * The pig grows when a student answers well and shrinks when they don't.
 */

export const STAGES = [
  { name: "Piglet", min: 0 },
  { name: "Weaner", min: 5 },
  { name: "Grower", min: 15 },
  { name: "Big Pig", min: 40 },
  { name: "Champion Hog", min: 80 },
] as const;

export const START_KG = 3;
export const MIN_KG = 1;

export const TARGETS = [
  { code: "A1", label: "A1 · Beginner", hint: "CEFR A1 (use only very common words and very short sentences, be very encouraging)" },
  { code: "A2", label: "A2 · Elementary", hint: "CEFR A2 (keep language very simple, short sentences)" },
  { code: "B1", label: "B1 · Intermediate", hint: "CEFR B1 / IELTS 4.5-5.0" },
  { code: "B2", label: "B2 · Upper-intermediate", hint: "CEFR B2 / IELTS 5.5-6.5" },
  { code: "C1", label: "C1 · Advanced", hint: "CEFR C1 / IELTS 7.0+ (be picky: collocation, nuance, register)" },
  { code: "C2", label: "C2 · Proficiency", hint: "CEFR C2 / IELTS 8.0-9.0 (expect precise, idiomatic, natural language; comment on subtle nuance)" },
] as const;
export type Target = (typeof TARGETS)[number]["code"];

export type Mood = "delighted" | "happy" | "okay" | "confused" | "grumpy" | "sleepy";
export type QuestionType = "comprehension" | "personal" | "opinion";
export type Scores = { answer: number; grammar: number; vocabulary: number; fluency: number };

export type PigReply = {
  reaction: string;
  next_question: string;
  question_type: QuestionType;
  new_word: { word: string; meaning: string } | null;
  mood: Mood;
  scores?: Scores;
  answer_correct?: boolean | null;
  correction?: { needed: boolean; original: string; better: string; why: string } | null;
  suspect_words?: { heard: string; probably_meant: string; tip: string }[];
};

/** A student's pig as the website stores it. */
export type Pen = {
  pig_name: string;
  kg: number;
  best_kg: number;
  talks: number;
  week_gain: number;
  streak: number;
  last_day: string | null;
  show_on_board: boolean;
};

export const NEW_PEN = (name = "Bun"): Pen => ({
  pig_name: name,
  kg: START_KG,
  best_kg: START_KG,
  talks: 0,
  week_gain: 0,
  streak: 0,
  last_day: null,
  show_on_board: true,
});

export function stageOf(kg: number) {
  let s: (typeof STAGES)[number] = STAGES[0];
  for (const st of STAGES) if (kg >= st.min) s = st;
  return s;
}

export function nextStage(kg: number) {
  return STAGES.find((s) => s.min > kg) ?? null;
}

/** How big to draw the pig: grows quickly at first, then slowly. */
export function scaleOf(kg: number) {
  return 0.45 + 0.75 * Math.min(1, Math.log(Math.max(kg, 1)) / Math.log(120));
}

/** Kilograms won or lost for one answer. */
export function computeDelta(r: Pick<PigReply, "scores" | "answer_correct" | "suspect_words">, spoken: boolean) {
  const s = r.scores;
  const vals = s ? [s.answer, s.grammar, s.vocabulary, s.fluency].map(Number).filter((n) => !Number.isNaN(n)) : [];
  const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 5;
  let d = avg >= 9 ? 3.5 : avg >= 8 ? 2.5 : avg >= 7 ? 1.5 : avg >= 6 ? 0.5 : avg >= 5 ? 0 : avg >= 4 ? -1 : -2;
  if (r.answer_correct === true) d += 0.5;
  if (r.answer_correct === false) d -= 0.5;
  // speaking is harder than typing: a small bonus for using your voice
  if (spoken) d += 0.5;
  if (spoken && Array.isArray(r.suspect_words)) d -= Math.min(1.2, r.suspect_words.length * 0.4);
  return Math.round(d * 10) / 10;
}

/** Calendar day and week (Monday) in Vietnam time, as YYYY-MM-DD. */
export function vnDay(d = new Date()) {
  return new Date(d.getTime() + 7 * 3600_000).toISOString().slice(0, 10);
}
export function vnWeek(d = new Date()) {
  const vn = new Date(d.getTime() + 7 * 3600_000);
  vn.setUTCDate(vn.getUTCDate() - ((vn.getUTCDay() + 6) % 7));
  return vn.toISOString().slice(0, 10);
}
export function dayDiff(a: string, b: string) {
  return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000);
}

/** Apply one scored answer to a pen (streak, week total, weight). Returns the new pen. */
export function feedPen<P extends Pen & { week_key?: string | null }>(pen: P, delta: number, now = new Date()): P {
  const today = vnDay(now);
  const week = vnWeek(now);
  const next = { ...pen };
  next.kg = Math.max(MIN_KG, Math.round((Number(pen.kg) + delta) * 10) / 10);
  next.best_kg = Math.max(Number(pen.best_kg) || 0, next.kg);
  next.talks = (pen.talks || 0) + 1;
  if (pen.week_key !== week) next.week_gain = 0;
  next.week_key = week;
  next.week_gain = Math.round((Number(next.week_gain) + Math.max(0, delta)) * 10) / 10;
  if (pen.last_day !== today) {
    next.streak = pen.last_day && dayDiff(pen.last_day, today) === 1 ? (pen.streak || 0) + 1 : 1;
    next.last_day = today;
  }
  return next;
}

/** A pig that waited days without a chat gets hungry: up to 3 kg lost, streak reset. */
export function hunger<P extends Pen>(pen: P, now = new Date()): { pen: P; missed: number; loss: number } {
  const today = vnDay(now);
  if (!pen.last_day || pen.last_day === today) return { pen, missed: 0, loss: 0 };
  const missed = dayDiff(pen.last_day, today) - 1;
  if (missed <= 0) return { pen, missed: 0, loss: 0 };
  const loss = Math.min(3, missed * 0.5);
  return {
    pen: { ...pen, kg: Math.max(MIN_KG, Math.round((Number(pen.kg) - loss) * 10) / 10), streak: 0, last_day: vnDay(new Date(now.getTime() - 86400000)) },
    missed,
    loss,
  };
}

export const MOUTHS: Record<Mood, string> = {
  delighted: "M106 144 q13 16 26 0 q-13 4 -26 0",
  happy: "M108 146 q11 9 22 0",
  okay: "M110 148 l18 0",
  confused: "M108 148 q5 -4 9 0 q5 4 9 0 q3 -3 4 -1",
  grumpy: "M108 151 q11 -8 22 0",
  sleepy: "M112 148 q7 3 14 0",
};
