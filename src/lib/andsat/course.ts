/** How far students are in the weeks of a course, for every dashboard, the parents' page and the letters. */
import { today } from "@/lib/andsat/data";
import { Content, Eng, skillName, type Prog, type Progress, type Stats } from "@/lib/andsat/engine";
import { DSAT_COURSES, type DsatCourse } from "@/lib/class-course";
import type { createClient } from "@/lib/supabase/server";

type Supa = Awaited<ReturnType<typeof createClient>>;
type Lang = "vi" | "en";
export type CourseKey = "n" | "a" | "x";
export type CourseWeek = { title: string; goal: string; steps: [code: string, label: string][] };
/** w = null: nothing saved yet. quiet = days since the last step (null = not known). */
export type CoursePerson = { id: string; name: string; href?: string; w: string[] | null; quiet: number | null };
export type CourseProgress = { key: CourseKey; name: string; open: string; weeks: CourseWeek[]; people: CoursePerson[] };

const PLAN = { n: Content.COURSE10, a: Content.COURSE15, x: Content.COURSE };
const PAGE = { n: "nen-tang", a: "khoa-1450", x: "khoa-1600" };
const STEP: Record<Lang, Record<string, string>> = {
  vi: { a: "Học phần đọc viết", r: "Bộ luyện đọc viết", b: "Học phần Toán", m: "Bộ luyện Toán", o: "Bộ ôn Toán", v: "Từ vựng", e: "Làm lại câu trong sổ lỗi", t: "Đề của tuần", c: "Kiểm tra cuối tuần" },
  en: { a: "Reading and writing lessons", r: "Reading and writing set", b: "Math lessons", m: "Math set", o: "Math review set", v: "Vocabulary", e: "Error log review", t: "Test of the week", c: "End-of-week check" },
};
export const courseKey = (c: DsatCourse): CourseKey => (c === "S16" ? "x" : "a");
export const courseName = (k: CourseKey, lang: Lang = "vi") => (k === "n" ? (lang === "vi" ? "Chặng nền tảng" : "Foundation stage") : DSAT_COURSES[k === "x" ? "S16" : "S15"]);

export const courseWeeks = (k: CourseKey, lang: Lang = "vi"): CourseWeek[] =>
  PLAN[k].weeks.map((w, i) => ({ title: lang === "vi" ? w.t : `Week ${i + 1}`, goal: lang === "vi" ? w.goal : [...w.rw, ...w.m].map(skillName).join(", "), steps: Eng.parts(w).map((p) => [p, STEP[lang][p]]) }));

/** From the full saved copy when the page has it, else from the small summary. undefined = an old summary that does not say. */
export const progOf = (stats: Partial<Stats> | undefined, data?: Progress | null): Prog | undefined => (data ? Eng.courses(data as { wk?: unknown; tests?: unknown }) : stats?.prog);
const quietOf = (t: number) => (t ? Math.max(0, Math.round((Date.parse(today()) - Date.parse(new Date(t + 7 * 3600_000).toISOString().slice(0, 10))) / 86_400_000)) : null);

/** The courses to show for these people: their class's course first, then any other one somebody has started. */
export function courseProgress(people: { id: string; name: string; href?: string; prog: Prog | undefined }[], main: CourseKey[]): CourseProgress[] {
  const keys = [...new Set<CourseKey>([...main, ...(["x", "a", "n"] as const).filter((k) => people.some((p) => p.prog?.[k]))])];
  return keys.map((key) => ({
    key, name: courseName(key), open: `/andsat/index.html#${PAGE[key]}`, weeks: courseWeeks(key),
    people: people.filter((p) => main.includes(key) || p.prog?.[key]).map((p) => { const c = p.prog?.[key]; return { id: p.id, name: p.name, href: p.href, w: p.prog ? (c?.w ?? []) : null, quiet: c ? quietOf(c.t) : null }; }),
  }));
}

/** Summaries saved before 2 Jan 2027 have no course progress: read the ticks of those students themselves. */
export async function progMap(supabase: Supa, map: Map<string, { stats: Partial<Stats> }>): Promise<Map<string, Prog>> {
  const out = new Map<string, Prog>(), old: string[] = [];
  for (const [id, s] of map) if (s.stats.prog) out.set(id, s.stats.prog); else old.push(id);
  if (old.length) {
    const { data } = await supabase.from("andsat_progress").select("user_id, wk:data->wk").in("user_id", old);
    for (const r of (data ?? []) as unknown as { user_id: string; wk: unknown }[]) out.set(r.user_id, Eng.courses({ wk: r.wk ?? {} }));
  }
  return out;
}

/** One course of one student in words for the family, in either language. */
export function courseFacts(prog: Prog | undefined, main: CourseKey[]) {
  return ([...new Set([...main, ...(["x", "a", "n"] as const)])]).filter((k) => prog?.[k]).map((k) => {
    const c = prog![k]!, n = PLAN[k].weeks.length, full = PLAN[k].weeks.map((w, i) => c.w[i]?.endsWith("*") || (c.w[i]?.length ?? 0) >= Eng.parts(w).length);
    const at = full.indexOf(false), left = at < 0 ? [] : Eng.parts(PLAN[k].weeks[at]).filter((p) => !c.w[at]?.includes(p));
    return { key: k, n, done: full.filter(Boolean).length, at: at < 0 ? null : at + 1, left, last: c.t || null, quiet: quietOf(c.t) };
  });
}
export const stepNames = (codes: string[], lang: Lang) => codes.map((c) => STEP[lang][c]);
