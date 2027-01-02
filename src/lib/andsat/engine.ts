/**
 * ADSAT's own question engine, used by the server to mark results again (a score never comes from the browser)
 * and to read a student's progress. The same plain files run in the browser: public/andsat/js/{mathgen,content,engine}.js.
 */
import * as engineFile from "../../../public/andsat/js/engine.js";
import * as contentFile from "../../../public/andsat/js/content.js";
import longFile from "../../../public/andsat/js/long.js";
import BOOK_LIST from "../../../private/andsat/books/index.json";
import RW from "../../../private/andsat/rw.json";

export type Q = { id: string; sec: "R" | "M"; skill: string; d: "E" | "M" | "H" | "X"; type: string; ans: number; p?: string; q?: string; choices: { t: string; w?: string }[] };
export type Mod = { sec: string; title: string; qs: string[]; ans: Record<string, number | string>; time: Record<string, number> };
export type Progress = Record<string, unknown> & { ep?: number; days?: Record<string, number>; err?: Record<string, Mistake> };
export type Mistake = { cause: number | null; note: string; box: number; due: string; t: number; u?: number; done?: boolean; back?: number; w?: number | string; src?: string };
/** [level 0–4, % right or null, questions counted, average seconds] */
export type SkillStat = [number, number | null, number, number];
/** Each started course: the steps done in every week, and when the last one was done (engine.js, courses()). n = foundation stage, a = Basic, x = Intensive. */
export type Prog = Partial<Record<"n" | "a" | "x", { w: string[]; t: number }>>;
export type Stats = {
  prog?: Prog;
  sk: Record<string, SkillStat>; err: number; due: number; cz: Record<string, number>; days: Record<string, number>;
  n: number; c: number; voc: number; read: number; fixed?: number;
  plan: { now?: number; goal?: number; date?: string; min?: number } | null; off: Record<string, { rw: number; m: number; t?: string }>;
};
export type SetSpec = { skills: string[]; diff: string; n: number; seed: number; v?: number };
type Week = { t: string; goal: string; rw: string[]; m: string[]; rev?: string[]; lv: string; mock?: string; think: string; task: string; rd: string; md: string; voc?: number[] };
type Engine = {
  setRW(a: unknown[]): void; split(a: unknown[]): { q: unknown[][]; parts: Record<string, unknown[]> }; get(id: string): Q | null; right(q: Q | null, a: unknown): boolean;
  start(kind: string, key: string): { mods: Mod[] }; score(mods: Mod[], hard: boolean): number; route(m: Mod): "H" | "E";
  pick(o: SetSpec): string[]; readCode(s: string): SetSpec | null; codeOf(o: SetSpec): string; mocks(): string[];
  merge(a: Progress, b: Progress): Progress; summary(d: Progress): Stats; courses(d: { wk?: unknown; tests?: unknown }): Prog; parts(w: Week): string[]; insight(d: Progress): [kind: string, text: string, skill?: string][]; RW: Q[];
};
type Long = { k: string; sec: "R" | "M"; t: string; min: number; ids: string[] };
type Advice = { to: "n" | "a" | "x" | "mock"; t: string; d: string; href: string; b: string };
type Content = { advise(r: { kind: string; ok: number; n: number; total: number | null }): Advice; SKILLS: Record<string, [sec: "R" | "M", domain: string, name: string, note: string]>; CAUSES: string[]; COURSE: { intro: string; gate: string[]; method: [string, string][]; weeks: Week[] }; COURSE15: { intro: string; gate: string[]; method: [string, string][]; weeks: Week[] }; COURSE10: { intro: string; gate: string[]; method: [string, string][]; weeks: Week[] } };

const pickDefault = <T,>(m: unknown) => ((m as { default?: T }).default ?? m) as T;
export const Eng = pickDefault<Engine>(engineFile);
export const Content = pickDefault<Content>(contentFile);
Eng.setRW(RW as unknown[]);
/** Timed modules longer and harder than the real test (scripts/andsat/build-long.js). */
export const LONG = pickDefault<Long[]>(longFile);
/** The ADSAT books and their chapters, for "read this first" on a class task. */
export const BOOKS = (BOOK_LIST as { id: string; t: string; ch: { n: string; t: string }[] }[]).filter((b) => b.id !== "gv").map((b) => ({ id: b.id, name: b.t, chapters: b.ch.map((c) => ({ value: `${b.id}-${c.n}`, name: c.t })) }));

export const SKILLS = Content.SKILLS;
export const CAUSES = Content.CAUSES;
export const skillName = (s: string) => SKILLS[s]?.[2] ?? s;
export const LEVEL_VI = ["Mới", "Yếu", "Đang lên", "Khá", "Vững"];
export const DIFF_VI: Record<string, string> = { E: "Dễ", M: "Vừa", H: "Khó", X: "Cực khó", MIX: "Trộn", HX: "Khó và cực khó", EM: "Dễ và vừa", MH: "Vừa và khó", ALL: "Mọi mức" };

/** What a class task stores in assignments.ielts_item: "set:<code>", "full:3", "rw:3", "math:5", "long:R1", or "own" (the teacher's own task, handed in as text or files and marked by a teacher). */
export function readItem(item: string): { kind: "code" | "full" | "rw" | "math" | "own"; key: string; text: string; max: number } | null {
  if (item === "own") return { kind: "own", key: "", text: "Bài tự luận, thầy cô chấm", max: 10 };
  const i = item.indexOf(":");
  const [k, v] = [item.slice(0, i), item.slice(i + 1)];
  if (k === "set") {
    const o = Eng.readCode(v);
    if (!o) return null;
    return { kind: "code", key: v.toUpperCase(), text: `${o.n} câu · ${DIFF_VI[o.diff]} · ${o.skills.map(skillName).join(", ")}`, max: 10 };
  }
  if (k === "long") {
    const x = LONG.find((y) => y.k === v);
    return x ? { kind: "code", key: `LONG:${x.k}`, text: `${x.t}: ${x.ids.length} câu, ${x.min} phút, khó hơn đề thật`, max: 10 } : null;
  }
  if ((k === "full" || k === "rw") && Eng.mocks().includes(`t${v}`)) return { kind: k, key: v, text: k === "full" ? `Mock test ${v}: 98 câu, 2 giờ 14 phút` : `Reading and Writing ${v}: 54 câu, 64 phút`, max: k === "full" ? 1600 : 800 };
  if (k === "math" && /^([1-9]|1\d|20)$/.test(v)) return { kind: "math", key: v, text: `Đề Toán ${v}: 44 câu, 70 phút`, max: 800 };
  return null;
}

export type Marked = { kind: string; key: string; name: string; rw: number | null; math: number | null; total: number | null; correct: number; questions: number; seconds: number; skills: Record<string, [number, number]>; detail: Record<string, unknown> };
/** Added to the saved name of a set done with the clock off, so teachers and parents see it everywhere. */
export const UNTIMED = " (không tính giờ)";
const KINDS = new Set(["full", "rw", "math", "code", "diag", "practice"]);
const text = (v: unknown, n: number) => String(v ?? "").slice(0, n);

/** Marks a finished set again from the student's answers. Returns null when the data makes no sense. */
export function markResult(raw: unknown): (Marked & { clientId: string; date: number }) | null {
  const r = raw as { id?: unknown; kind?: unknown; key?: unknown; code?: unknown; name?: unknown; date?: unknown; mods?: unknown };
  if (!r || typeof r !== "object" || !Array.isArray(r.mods) || !r.mods.length || r.mods.length > 4) return null;
  const kind = text(r.kind, 20);
  const clientId = text(r.id, 80);
  if (!KINDS.has(kind) || !clientId) return null;
  const mods: (Mod & { n: number })[] = [];
  const skills: Record<string, [number, number]> = {};
  let correct = 0, questions = 0, seconds = 0;
  for (const m of r.mods as Mod[]) {
    if (!m || !Array.isArray(m.qs) || !m.qs.length || m.qs.length > 60 || new Set(m.qs).size !== m.qs.length) return null;
    const out: Mod & { n: number } = { sec: text(m.sec, 1), title: text(m.title, 80), qs: [], ans: {}, time: {}, n: 0 };
    for (const id of m.qs) {
      const q = typeof id === "string" && id.length <= 80 ? Eng.get(id) : null;
      if (!q) return null;
      out.qs.push(id);
      const a = m.ans?.[id];
      if (typeof a === "number" || typeof a === "string") out.ans[id] = typeof a === "string" ? a.slice(0, 12) : a;
      const t = Math.max(0, Math.min(7200, Math.round(Number(m.time?.[id]) || 0)));
      out.time[id] = t;
      seconds += t;
      questions++;
      const s = (skills[q.skill] ??= [0, 0]);
      s[1]++;
      if (Eng.right(q, out.ans[id])) { s[0]++; correct++; out.n++; }
    }
    mods.push(out);
  }
  const key = text(kind === "code" ? r.code : r.key, 200).toUpperCase();
  let rw: number | null = null, math: number | null = null, rR: string | undefined, rM: string | undefined;
  if (kind === "full" || kind === "rw" || kind === "math") {
    // A real test: the right number of modules, a first module of the right size, and the score worked out here.
    if (mods.length !== (kind === "full" ? 4 : 2)) return null;
    // The same size as that test, not the same questions: a bank update may land while someone is mid-test.
    let first: number;
    try { first = Eng.start(kind, key).mods[0].qs.length; } catch { return null; }
    if (first !== mods[0].qs.length) return null;
    if (kind !== "math") { rR = Eng.route(mods[0]); rw = Eng.score(mods.slice(0, 2), rR === "H"); }
    if (kind !== "rw") { const m = kind === "full" ? mods.slice(2) : mods; rM = Eng.route(m[0]); math = Eng.score(m, rM === "H"); }
  }
  const date = Number(r.date) > 0 && Number(r.date) <= Date.now() + 60_000 ? Number(r.date) : Date.now();
  const total = kind === "full" ? rw! + math! : null;
  const free = !!(raw as { free?: unknown }).free; // done with the clock off
  const detail = { id: clientId, kind, key, name: text(r.name, 200), date, mods, ...(rR ? { rR } : {}), ...(rM ? { rM } : {}), ...(rw ? { rw } : {}), ...(math ? { math } : {}), ...(total ? { total } : {}), ...(kind === "code" ? { code: key } : {}), ...(free ? { free: 1 } : {}) };
  return { clientId, date, kind, key, name: text(r.name, 200) + (free ? UNTIMED : ""), rw, math, total, correct, questions, seconds: Math.min(86400, seconds), skills, detail };
}

/** Keeps saved progress to a sane shape and size before it is stored. */
export function cleanProgress(raw: unknown): Progress | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const d = raw as Record<string, unknown>;
  for (const k of ["att", "log", "err", "voc", "days", "off", "read", "wk", "qt", "sv", "myv", "wu"]) if (d[k] !== undefined && (typeof d[k] !== "object" || d[k] === null || Array.isArray(d[k]))) return null;
  if (d.tests !== undefined && !Array.isArray(d.tests)) return null;
  return d as Progress;
}
