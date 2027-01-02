/**
 * The weeks of an ADSAT course with everything a class needs (Vu, 2 Jan 2027: opening a class must show its lessons, lectures
 * and homework at once, as on Aenglish): two lessons a week, skill pages, videos, book chapters, homework, and for staff the
 * lesson plans and the questions to project. Nothing is typed here twice: the weeks come from content.js, the lesson plans from
 * the teacher's book (private/andsat/books/gv) and the videos from videos-data.js. Server only.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import BOOK_LIST from "../../../private/andsat/books/index.json";
import { planOf, weekNo } from "@/lib/andsat/lesson";
import { Eng, readItem, SKILLS, skillName } from "@/lib/andsat/engine";
import { A } from "@/lib/andsat/links";
import type { DsatCourse } from "@/lib/class-course";

export type Video = { href: string; t: string; min: number };
export type KitSkill = { id: string; name: string; vi: string; videos: Video[] };
export type KitLesson = { title: string; goal: string; skills: KitSkill[]; books: { name: string; chapters: { n: number; t: string; href: string }[] }[]; plan?: string; show?: string; shown?: number };
export type KitWork = { step: string; label: string; sub: string };
export type KitWeek = { tag: string; title: string; goal: string; think: string; extra: string; lessons: [KitLesson, KitLesson]; work: KitWork[]; voc: number[]; open: string; homeworkPlan?: string };

type Book = { id: string; t: string; ch: { n: string; f: string; t: string; h: string[] }[] };
const BOOKS = BOOK_LIST as Book[];
const SHORT: Record<string, string> = { np: "Ngữ pháp", rw: "Reading & Writing", tv: "Từ vựng", math: "Math", x: "Intensive 1600", bt: "Bài tập R&W", bm: "Bài tập Math" };

type VideoRow = { id: string; t: string; min: number; lv: string };
let videos: Record<string, VideoRow[]> | null = null;
function videoList() {
  if (!videos) {
    const s = readFileSync(path.join(process.cwd(), "public", "andsat", "js", "videos-data.js"), "utf8");
    videos = (JSON.parse(s.slice(s.indexOf("{"), s.lastIndexOf("}") + 1)) as { list: Record<string, VideoRow[]> }).list;
  }
  return videos;
}
const skill = (s: string, hard: boolean): KitSkill => ({
  id: s, name: skillName(s), vi: SKILLS[s]?.[3] ?? "",
  // Basic starts from the foundation video, Intensive from the hard one.
  videos: (videoList()[s] ?? []).filter((v) => v.lv !== (hard ? "1000" : "1600")).map((v) => ({ href: A(`video-${v.id}`), t: v.t, min: v.min })),
});
const books = (s: string) => s.split(" ").filter(Boolean).map((x) => {
  const [b, list] = x.split(":"), book = BOOKS.find((k) => k.id === b)!;
  return { name: SHORT[b] ?? book.t, chapters: list.split(",").map((n) => ({ n: +n, t: book.ch.find((c) => +c.n === +n)?.t ?? "", href: A(`sach-${b}-${n.padStart(2, "0")}`) })) };
});

/** The teacher's book chapter of a week: lesson titles, goals, and the questions worked through in class. */
function lessonPlan(course: DsatCourse, i: number) {
  const ch = BOOKS.find((b) => b.id === "gv")?.ch.find((c) => c.f.endsWith(`${course === "S16" ? "k1600" : "k1400"}-tuan-${i + 1}.md`));
  if (!ch) return null;
  const text = readFileSync(path.join(process.cwd(), "private", "andsat", "books", "gv", ch.f), "utf8");
  const part = (k: number) => {
    const s = text.split(/^## /m).find((x) => x.startsWith(`Buổi ${k}:`)) ?? "";
    return {
      title: s.split("\n")[0].replace(/^Buổi \d: */, "").trim(),
      goal: (/\*\*Mục tiêu\.\*\* *(.+)/.exec(s)?.[1] ?? "").replace(/[*$]/g, "").trim(),
      qs: (/^@qs [^:]*: *(.+)$/m.exec(s)?.[1] ?? "").split(/\s+/).filter((id) => Eng.get(id)),
    };
  };
  const at = (start: string) => A(`sach-gv-${ch.n}-${ch.h.findIndex((h) => h.startsWith(start)) + 1}`);
  return { parts: [part(1), part(2)], at };
}

const kits = new Map<string, KitWeek[]>();
/** staff adds the lesson plans and the questions to project; never pass true for a student. */
export function courseKit(course: DsatCourse, staff: boolean): KitWeek[] {
  const key = `${course}${staff}`, had = kits.get(key);
  if (had) return had;
  const hard = course === "S16", n = hard ? 10 : 15;
  const kit = planOf(course).map((w, i): KitWeek => {
    const tag = w.t.split(":")[0], plan = lessonPlan(course, i), names = (l: string[]) => l.map(skillName).join(", ");
    const lesson = (k: 0 | 1, ids: string[], read: string): KitLesson => {
      const p = plan?.parts[k];
      return { title: p?.title || names(ids), goal: p?.goal ?? "", skills: ids.map((s) => skill(s, hard)), books: books(read),
        ...(staff && plan && p ? { plan: plan.at(`Buổi ${k + 1}:`), ...(p.qs.length ? { show: A(`chieu-${p.qs.join(",")}`), shown: p.qs.length } : {}) } : {}) };
    };
    const mock = w.mock ? readItem(w.mock) : null;
    const work: KitWork[] = [
      { step: "r", label: "Bộ luyện đọc viết", sub: `${n} câu: ${names(w.rw)}` },
      { step: "m", label: "Bộ luyện Toán", sub: `${n} câu: ${names(w.m)}` },
      ...(w.rev ? [{ step: "o", label: "Bộ ôn Toán", sub: `10 câu: ${names(w.rev)}` }] : []),
      mock ? { step: "t", label: mock.text.split(":")[0], sub: mock.text.split(": ")[1] ?? "" } : { step: "c", label: "Kiểm tra cuối tuần", sub: "12 câu, đúng từ 10 câu là đạt" },
    ];
    return {
      tag, title: w.t, goal: w.goal, think: w.think, extra: w.mock ? "" : w.task, lessons: [lesson(0, w.rw, w.rd), lesson(1, w.m, w.md)], work,
      voc: w.voc ? Array.from({ length: w.voc[1] - w.voc[0] + 1 }, (_, j) => w.voc![0] + j) : [],
      open: A(`khoa-${hard ? 1600 : 1450}-${i + 1}`), ...(staff && plan ? { homeworkPlan: plan.at("Bài về nhà") } : {}),
    };
  });
  kits.set(key, kit);
  return kit;
}

type Lesson = { id: string; starts_at: string; minutes?: number; topic: string | null };
type Task = { title: string; due_at: string | null };
/** The lessons of each week, in order. */
export function lessonsByWeek<T extends Lesson>(course: DsatCourse, sessions: T[]): T[][] {
  const list = [...sessions].sort((a, b) => a.starts_at.localeCompare(b.starts_at)), out: T[][] = planOf(course).map(() => []);
  for (const s of list) { const i = weekNo(list[0].starts_at, s.starts_at, s.topic); out[i]?.push(s); }
  return out;
}
/** The week the class is in: by its timetable, else by its homework, else the one after the last week set. */
export function weekNow(course: DsatCourse, sessions: Lesson[], tasks: Task[], own = 0) {
  const plan = planOf(course), now = Date.now(), last = plan.length - 1;
  const by = lessonsByWeek(course, sessions), end = (s: Lesson) => Date.parse(s.starts_at) + (s.minutes ?? 90) * 60_000;
  const next = by.findIndex((l) => l.some((s) => end(s) > now));
  if (next >= 0) return next;
  const of = plan.map((w) => tasks.filter((t) => t.title.startsWith(`${w.t.split(":")[0]} ·`)));
  const due = of.findIndex((l) => l.some((t) => t.due_at && Date.parse(t.due_at) >= now));
  if (due >= 0) return due;
  const held = by.findLastIndex((l) => l.length > 0), set = of.findLastIndex((l) => l.length > 0);
  return Math.min(last, Math.max(held, set, own, 0));
}
