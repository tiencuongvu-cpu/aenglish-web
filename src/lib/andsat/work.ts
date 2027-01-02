/**
 * Homework, lessons attended and self-study of ADSAT students, in the small shape the "Bài tập" report reads
 * (public/andsat/js/board.js, view work). One loader for every dashboard, so they can never disagree. Server only.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { vnDate, type DsatClass, type Result } from "@/lib/andsat/data";
import { BOOKS, skillName, SKILLS } from "@/lib/andsat/engine";
import { isNear, studentView } from "@/lib/andsat/week-data";
import { allRows } from "@/lib/progress/study";
import type { createClient } from "@/lib/supabase/server";

type Supa = Awaited<ReturnType<typeof createClient>>;
type Task = { id: string; title: string; ielts_item: string; max_score: number; due_at: string | null; class_id: string; created_at: string };
type Sub = { assignment_id: string; student_id: string; score: number | null; graded_at: string | null; attempt_path: string | null; submitted_at: string };
type Session = { id: string; class_id: string; starts_at: string; topic: string | null };
/** 0 not due yet, 1 handed in on time, 2 handed in late, 3 past its deadline and not handed in. */
export type HwState = 0 | 1 | 2 | 3;
export type Hw = [task: number, state: HwState, pct: number | null, mark: string | null, day: string | null, href: string | null];
export type Learn = { n: [videos: number, lessons: number, chapters: number, words: number]; l: [day: string, item: string][] };
export type Work = {
  tasks: { id: string; n: string; c: string; d: string | null; href: string }[];
  ses: { id: string; c: string; d: string; n: string }[];
  by: Map<string, { hw: Hw[]; att: [number, string][] }>;
};

/** me: the reader is the student, so a task opens where they do it; otherwise it opens on the class page. */
export async function workOf(supabase: Supa, classes: Pick<DsatClass, "id">[], ids: string[], results: Result[], me = false): Promise<Work> {
  const cids = classes.map((c) => c.id), by: Work["by"] = new Map(ids.map((i) => [i, { hw: [], att: [] }]));
  if (!cids.length || !ids.length) return { tasks: [], ses: [], by };
  const [tasks, sessions, mem] = await Promise.all([
    allRows<Task>((a, b) => supabase.from("assignments").select("id, title, ielts_item, max_score, due_at, class_id, created_at").in("class_id", cids).eq("ielts_kind", "dsat").order("id").range(a, b)),
    allRows<Session>((a, b) => supabase.from("class_sessions").select("id, class_id, starts_at, topic").in("class_id", cids).lt("starts_at", new Date().toISOString()).order("id").range(a, b)),
    allRows<{ class_id: string; student_id: string; joined_at: string }>((a, b) => supabase.from("class_members").select("class_id, student_id, joined_at").in("class_id", cids).order("class_id").order("student_id").range(a, b)),
  ]);
  const one = ids.length === 1 ? ids[0] : null;
  const many = async <T,>(list: string[], read: (part: string[]) => Promise<T[]>) => (await Promise.all(Array.from({ length: Math.ceil(list.length / 80) }, (_, i) => read(list.slice(i * 80, i * 80 + 80))))).flat();
  const [subs, att] = await Promise.all([
    many(tasks.map((t) => t.id), (part) => allRows<Sub>((a, b) => { const q = supabase.from("submissions").select("assignment_id, student_id, score, graded_at, attempt_path, submitted_at").in("assignment_id", part); return (one ? q.eq("student_id", one) : q).order("id").range(a, b); })),
    many(sessions.map((s) => s.id), (part) => allRows<{ session_id: string; student_id: string; status: string }>((a, b) => { const q = supabase.from("attendance").select("session_id, student_id, status").in("session_id", part); return (one ? q.eq("student_id", one) : q).order("session_id").order("student_id").range(a, b); })),
  ]);
  // A better second try moves submitted_at, so the first marked result of a task says when it was really handed in.
  const first = new Map<string, string>();
  for (const r of results) if (r.assignment_id) { const k = `${r.assignment_id} ${r.user_id}`, old = first.get(k); if (!old || r.created_at < old) first.set(k, r.created_at); }
  const sub = new Map(subs.map((s) => [`${s.assignment_id} ${s.student_id}`, s])), joined = new Map(mem.map((m) => [`${m.class_id} ${m.student_id}`, m.joined_at]));
  const open = (t: Task) => (me ? studentView(new Map())(t).href : `/andsat/teacher/classes/${t.class_id}#bai-${t.id}`);
  const list = tasks.sort((a, b) => (a.due_at ?? a.created_at).localeCompare(b.due_at ?? b.created_at) || a.title.localeCompare(b.title, "vi"));
  const shown: Work["tasks"] = [], now = Date.now();
  for (const t of list) {
    const rows = ids.flatMap((id): [string, Hw][] => {
      const since = joined.get(`${t.class_id} ${id}`), s = sub.get(`${t.id} ${id}`), due = t.due_at ? Date.parse(t.due_at) : Infinity;
      if (!since) return [];
      if (!s) {
        // Work of later weeks is not "to do" yet, and nobody owes work that was due before they joined.
        if (!isNear(t.due_at) || due < Date.parse(since)) return [];
        return [[id, [shown.length, due < now ? 3 : 0, null, null, null, me ? open(t) : null]]];
      }
      const k = first.get(`${t.id} ${id}`), at = k && k < s.submitted_at ? k : s.submitted_at;
      const v = studentView(new Map([[t.id, s]]))(t), waiting = t.ielts_item === "own" && !s.graded_at;
      return [[id, [shown.length, Date.parse(at) > due ? 2 : 1, s.score === null || waiting ? null : Math.round((s.score / (t.max_score || 10)) * 100), v.done ?? "Đã nộp", vnDate(at), me ? v.href : t.ielts_item === "own" ? `/andsat/teacher/cham-bai/${t.id}` : s.attempt_path]]];
    });
    if (!rows.length) continue;
    shown.push({ id: t.id, n: t.title, c: t.class_id, d: t.due_at ? vnDate(t.due_at) : null, href: open(t) });
    for (const [id, h] of rows) by.get(id)!.hw.push(h);
  }
  const marks = new Map<string, typeof att>();
  for (const a of att) marks.set(a.session_id, [...(marks.get(a.session_id) ?? []), a]);
  const ses = sessions.filter((s) => marks.has(s.id)).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  ses.forEach((s, i) => { for (const a of marks.get(s.id)!) by.get(a.student_id)?.att.push([i, a.status]); });
  return { tasks: shown, ses: ses.map((s) => ({ id: s.id, c: s.class_id, d: vnDate(s.starts_at), n: s.topic ?? "Buổi học" })), by };
}

/** The numbers of a tile: what was due or handed in, and what is still missing. */
export function workSum(w: Work) {
  let want = 0, done = 0, miss = 0, late = 0, came = 0, held = 0, todo = 0;
  for (const p of w.by.values()) {
    for (const [, s] of p.hw) { if (s === 0) { todo++; continue; } want++; if (s === 3) miss++; else done++; if (s === 2) late++; }
    for (const [, s] of p.att) { if (s === "excused") continue; held++; if (s !== "absent") came++; }
  }
  return { want, done, miss, late, todo, pct: want ? Math.round((done / want) * 100) : null, came, held, att: held ? Math.round((came / held) * 100) : null };
}
/** One tile for every dashboard. */
export const workTile = (w: Work, many: boolean) => {
  const s = workSum(w);
  return {
    value: s.pct === null ? (s.todo ? `${s.todo} bài` : s.att !== null ? `${s.att}%` : "–") : `${s.pct}%`,
    note: s.miss ? `thiếu ${s.miss} ${many ? "lượt nộp" : "bài"}` : s.pct !== null ? "đã nộp đủ bài" : s.todo ? "chưa tới hạn" : s.att !== null ? "đi học" : "bài về nhà, tự học",
    alert: s.miss > 0,
  };
};

type Saved = { vid?: Record<string, { done?: string | false }> | null; read?: Record<string, string> | null };
let titles: Map<string, string> | null = null;
function videoTitle(id: string) {
  if (!titles) {
    const s = readFileSync(path.join(process.cwd(), "public", "andsat", "js", "videos-data.js"), "utf8");
    const { list } = JSON.parse(s.slice(s.indexOf("{"), s.lastIndexOf("}") + 1)) as { list: Record<string, { id: string; t: string }[]> };
    titles = new Map(Object.values(list).flat().map((v) => [v.id, v.t]));
  }
  return titles.get(id);
}
/** Videos watched to the end, lessons and book chapters read, newest first. */
export function learnOf(d: Saved | null | undefined, words = 0, max = 120): Learn {
  const v = Object.entries(d?.vid ?? {}).flatMap(([k, x]) => (x?.done ? [[String(x.done), k] as [string, string]] : [])), r = Object.entries(d?.read ?? {}).map(([k, day]) => [String(day), k] as [string, string]);
  const book = (k: string) => k.startsWith("sach-");
  return { n: [v.length, r.filter((x) => !book(x[1])).length, r.filter((x) => book(x[1])).length, words], l: [...v, ...r].sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, max) };
}
export function itemName(k: string) {
  if (k in SKILLS) return skillName(k);
  if (k.startsWith("sach-")) { const c = k.slice(5), b = BOOKS.find((x) => x.chapters.some((y) => y.value === c)); return b ? `${b.name}: ${b.chapters.find((y) => y.value === c)!.name}` : "Chương sách"; }
  return videoTitle(k) ?? "Video bài giảng";
}
