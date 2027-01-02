/**
 * What to study on each day between two lessons (Vu, 2 Jan 2027: the timetable carries homework and which book to read, and uses
 * everything the site has). Worked out from the class's lessons and the course weeks, never saved: when a lesson moves, the days move.
 * Every day of the course has something, a lesson day too (the skill page to look at before class, words, the error log).
 * Reading and videos come first, then the homework sets, then the workbook; words and the error log every day. Server only.
 */
import BOOK_LIST from "../../../private/andsat/books/index.json";
import { Eng, skillName } from "@/lib/andsat/engine";
import { A } from "@/lib/andsat/links";
import { planOf, taskStep } from "@/lib/andsat/lesson";
import { addDay, dow, holidays, keyIn, offOn, partsOf } from "@/lib/andsat/timetable";
import { courseKit, type KitLesson } from "@/lib/andsat/weeks";
import type { DsatCourse } from "@/lib/class-course";

export type DayItem = { k: "doc" | "xem" | "lam" | "tu" | "loi"; t: string; href: string; min: number; done?: boolean; more?: boolean };
export type PlanDay = { date: string; week: number; items: DayItem[] };
type Session = { starts_at: string; topic: string | null };
type Task = { id: string; title: string; ielts_item: string; href?: string; done?: boolean };
type Job = DayItem & { step?: string };

const DRILL = (BOOK_LIST as { id: string; ch: { n: string; f: string; t: string }[] }[]).filter((b) => b.id === "bt" || b.id === "bm").flatMap((b) => b.ch.map((c) => ({ id: b.id, n: c.n, s: /^\d+-([a-z0-9]+)\.md$/.exec(c.f)?.[1]?.toUpperCase() ?? "" })));
const CAP = { S15: 75, S16: 90 }; // minutes a day that extra practice may fill
const WORDS = 10, LOG = 10;

/** The step of the course week a class task stands for; "t" is the test of the week. */
const stepOf = (title: string) => taskStep(title) ?? (/^Tuần (\d+) · (?:Mock test|Reading and Writing|Đề Toán) \d/.test(title) ? { week: +/\d+/.exec(title)![0] - 1, step: "t" } : null);

/** Jobs in their order over the days they have, so that every day gets about the same time. */
function spread(jobs: Job[], days: string[]): Map<string, Job[]> {
  const out = new Map(days.map((d) => [d, [] as Job[]])), all = jobs.reduce((a, j) => a + j.min, 0);
  let sum = 0;
  for (const j of jobs) { const i = Math.min(days.length - 1, Math.floor(((sum + j.min / 2) / all) * days.length)); out.get(days[i])!.push(j); sum += j.min; }
  return out;
}

const total = (d: PlanDay) => d.items.reduce((a, x) => a + x.min, 0);
/** A class that hurries has full days: what does not fit goes on to the next days, in place of the extra practice there. Nothing is dropped. */
function even(days: PlanDay[], cap: number) {
  let wait: DayItem[] = [];
  days.forEach((d, i) => {
    const last = i === days.length - 1, max = cap + 15, big = d.items.some((x) => x.min > 60);
    const put: DayItem[] = [];
    while (wait.length && !big) {
      if (!last && total(d) + put.reduce((a, x) => a + x.min, 0) + wait[0].min > cap) { const k = d.items.findLastIndex((x) => x.more); if (k < 0) break; d.items.splice(k, 1); continue; }
      put.push(wait.shift()!);
    }
    d.items.unshift(...put);
    // Reading goes on first, then videos, then sets; words, the error log and the test of the day stay.
    const out: DayItem[] = [];
    for (const k of ["doc", "xem", "lam"] as const) for (let j = d.items.length - 1; j >= 0 && !last && total(d) > (big ? 150 : max); j--) { const x = d.items[j]; if (x.k === k && !x.more && x.min <= 60) out.unshift(...d.items.splice(j, 1)); }
    wait = [...wait, ...out];
  });
  return days;
}

export function dayPlan(course: DsatCourse, sessions: Session[], tasks: Task[] = [], steps: string[] = []): PlanDay[] {
  const kit = courseKit(course, false), hard = course === "S16", cap = CAP[course as "S15" | "S16"];
  const held = sessions.flatMap((s) => { const k = keyIn(s.topic); return k ? [{ date: partsOf(s.starts_at).date, week: +k.split(".")[0] - 1, n: +k.split(".")[1] }] : []; }).sort((a, b) => a.date.localeCompare(b.date));
  const busy = new Set(sessions.map((s) => partsOf(s.starts_at).date)), by = new Map<string, Task>();
  for (const t of tasks) { const s = stepOf(t.title); if (s) by.set(`${s.week}${s.step}`, t); }
  const out: PlanDay[] = [], off = held.length ? holidays(held[0].date, addDay(held.at(-1)!.date, 7)) : [];
  kit.forEach((w, i) => {
    const mine = held.filter((h) => h.week === i);
    if (!mine.length) return;
    const first = mine[0].date, second = mine.find((m) => m.n === 2)?.date ?? first, next = held.find((h) => h.week > i && h.date > first)?.date ?? addDay(first, 7);
    const got = (s: string) => !!steps[i] && (steps[i].endsWith("*") || steps[i].includes(s));
    const free = (from: string, to: string) => { const d: string[] = []; for (let x = addDay(from, 1); x < to; x = addDay(x, 1)) if (!busy.has(x)) d.push(x); return d; };
    const read = (l: KitLesson, s: string): Job[] => [
      ...l.books.flatMap((b) => b.chapters.map((c): Job => ({ k: "doc", t: `Đọc ${b.name}, chương ${c.n}: ${c.t}`, href: c.href, min: 15, step: s }))),
      ...l.skills.filter((x) => x.videos.length).map((x): Job => ({ k: "xem", t: `Video ${x.name}`, href: x.videos[0].href, min: Math.max(5, 2 * x.videos.reduce((a, v) => a + v.min, 0)), step: s })),
    ];
    const set = (step: string): Job[] => {
      const x = w.work.find((y) => y.step === step), t = by.get(`${i}${step}`);
      if (!x) return [];
      const mock = t?.ielts_item ?? "", min = step === "t" ? (/^full/.test(mock) || /mock/i.test(x.label) ? 134 : 64) : step === "o" || step === "c" ? 18 : hard ? 20 : 25;
      return [{ k: "lam", t: step === "t" ? `${x.label}, đúng giờ` : `${x.label} ${x.sub}`.replace(" câu: ", " câu, "), href: t?.href ?? w.open, min, step, done: t?.done }];
    };
    const drill = (l: KitLesson): Job[] => l.skills.flatMap((s) => { const d = DRILL.find((x) => x.s === s.id); return d ? [{ k: "lam" as const, t: `Sách bài tập: ${s.name}`, href: A(`sach-${d.id}-${d.n}`), min: 25, more: true }] : []; });
    const [A1, B1] = w.lessons, test = [...set("t"), ...set("c")];
    let before = [...read(A1, "a"), ...set("r")], d1 = second > first ? free(first, second) : [];
    const d2 = free(second, next);
    let after = [...read(B1, "b"), ...set("m"), ...set("o")];
    if (!d2.length && d1.length) { before = [...before, ...after]; after = []; }
    else if (!d1.length) { after = [...before, ...after]; before = []; d1 = []; }
    // Few days before the second lesson (Tuesday and Thursday classes): the homework and videos stay, reading that does not fit goes on after it.
    const room = (cap - WORDS - LOG) * d1.filter((d) => !offOn(d, off)).length;
    if (d1.length && d2.length) {
      let sum = before.reduce((a, x) => a + (x.k === "doc" ? 0 : x.min), 0);
      const late = before.filter((x) => x.k === "doc" && (sum += x.min) > room);
      before = before.filter((x) => !late.includes(x));
      after = [...late, ...after];
    }
    // The test of the week takes a day of its own at the end, a weekend day when there is one.
    const last = d2.length ? d2 : d1, testDay = test.length && last.length ? (test[0].min > 60 ? last.findLast((d) => dow(d) > 4 && !offOn(d, off)) : undefined) ?? last.at(-1)! : "";
    const full = test[0]?.min > 60 && last.length > 1, share = (jobs: Job[], days: string[]) => {
      // Public holidays stay light (words and the error log) whenever the work fits on the other days.
      const d = full ? days.filter((x) => x !== testDay) : days, work = d.filter((x) => !offOn(x, off));
      return spread(jobs, work.length ? work : d);
    };
    const plan = new Map([...share(before, d1), ...share(after, d2)]);
    if (testDay) plan.set(testDay, [...(plan.get(testDay) ?? []), ...test]);
    const more = { a: drill(A1), b: [...drill(B1), ...drill(A1)] }, old = kit[i - 1]?.lessons.flatMap((l) => l.skills) ?? [];
    [...d1, ...d2].forEach((date, j) => {
      const jobs = plan.get(date) ?? [], big = jobs.some((x) => x.min > 100);
      const daily: Job[] = big ? [] : [{ k: "tu" as const, t: "", href: "", min: WORDS }, { k: "loi" as const, t: "Sổ lỗi: làm lại câu tới hạn", href: A("so-loi"), min: LOG }];
      let sum = [...jobs, ...daily].reduce((a, x) => a + x.min, 0);
      const early = d1.includes(date), pool = early ? more.a : more.b, skills = [...(early ? [...A1.skills, ...old] : [...B1.skills, ...A1.skills])].map((x) => x.id), extra: Job[] = [];
      while (!big && !offOn(date, off) && extra.length < 3 && sum + 20 <= cap) {
        // The workbook first; when a long break uses it up, a new set of questions each day.
        let x = pool.shift();
        if (x && extra.some((e) => e.t === x!.t)) x = pool.shift();
        if (!x) { const s = skills[(j + extra.length) % skills.length], o = { skills: [s], diff: planOf(course)[i].lv, n: 10, seed: 1000 + +date.slice(5, 7) * 100 + +date.slice(8) + extra.length }; x = { k: "lam", t: `Luyện thêm 10 câu: ${skillName(s)}`, href: A(`de-${Eng.codeOf({ ...o, n: Eng.pick(o).length })}`), min: 20, more: true }; }
        extra.push(x); sum += x.min;
      }
      out.push({ date, week: i + 1, items: [...jobs, ...daily, ...extra].map(({ step, ...x }) => ({ ...x, done: !!x.done || (!!step && got(step)) })) });
    });
  });
  // A lesson day: a short warm-up before class.
  const seen = new Set<string>();
  for (const h of held) {
    const w = kit[h.week];
    if (!w || seen.has(h.date)) continue;
    seen.add(h.date);
    const l = w.lessons[h.n - 1];
    out.push({ date: h.date, week: h.week + 1, items: [
      ...(l?.skills.length ? [{ k: "doc" as const, t: `Xem trước bài học: ${l.skills[0].name}`, href: A(`bai-${l.skills[0].id.toLowerCase()}`), min: 10 }] : []),
      { k: "tu", t: "", href: "", min: WORDS },
      { k: "loi", t: "Sổ lỗi: làm lại câu tới hạn", href: A("so-loi"), min: LOG },
    ] });
  }
  out.sort((a, b) => a.date.localeCompare(b.date));
  // Vocabulary in order, one unit a day: the units of the week first, then those still waiting; once all are met, from the first one again.
  const wait: { u: number; i: number }[] = [], met: number[] = [];
  let at = -1, again = 0;
  for (const d of out) {
    while (at < d.week - 1) { at++; wait.push(...kit[at].voc.map((u) => ({ u, i: at }))); }
    const x = d.items.find((y) => y.k === "tu");
    if (!x) continue;
    const n = wait.shift(), u = n?.u ?? met[again++ % met.length];
    if (!u) { d.items = d.items.filter((y) => y !== x); continue; }
    if (n) met.push(u);
    x.t = `${n ? "Từ vựng" : "Ôn từ vựng"}, bài ${u}`; x.href = A(`tu-vung-${u}`);
    x.done = !!n && !!steps[n.i] && (steps[n.i].endsWith("*") || steps[n.i].includes("v"));
  }
  return even(out, cap);
}
