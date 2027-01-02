/**
 * Checks the automatic timetable for every course: JITI_ALIAS='{"@":"'$PWD'/src"}' npx jiti scripts/check-timetable.ts
 * Dates (class days, holidays, order), homework between classes, and that every lesson has reading and practice on real pages.
 * With BASE=http://localhost:3000 and COOKIE=… it also opens every link once.
 */
import fs from "node:fs";
import { COURSES } from "@/lib/course/catalogue";
import { buildHomeworkPlan, todayLine } from "@/lib/course/homework-plan";
import { courseClasses, courseDates, homeworkFor, lessonWork, sheetTasks } from "@/lib/course/program";
import { COURSE_WELCOME, startSteps } from "@/lib/course/welcome";
import { dayPlans } from "@/lib/course/day-plan";
import { classDates, cleanSlots, lessonKey, pushBack, slotsOf, type Slot } from "@/lib/course/timetable";
import { matchLessons, planLessons, timetableLessons } from "@/lib/course/timetable-data";
import { coursePost } from "@/lib/course/online";
import { coreItemHref } from "@/lib/book/web";
import { COURSE_UNITS, COURSE_CHECKS } from "@/lib/course/units";
import { bookOf, chaptersOf } from "@/lib/academic-books/web";
import { HOLIDAYS, holidaysBetween } from "@/lib/holidays";
import { addDays, fromVn, weekdayMon0 } from "@/lib/schedule";

let bad = 0;
const ok = (v: unknown, what: string) => { if (!v) { bad++; console.log("✗", what); } };
const T = (day: number, time = "18:00"): Slot => ({ day, time });
const PATTERNS: Record<string, Slot[]> = { "Mon Thu": [T(0), T(3)], "Tue Sat": [T(1, "19:30"), T(5, "09:00")], "Sat Sun": [T(5), T(6)], "one a week": [T(6, "08:00")], "three a week": [T(0), T(2), T(4)], "every day": [0, 1, 2, 3, 4, 5, 6].map((d) => T(d)) };
const starts = ["2027-01-04", "2027-01-13", "2027-08-30", "2027-12-20"];
const links = new Map<string, string>();

for (const c of COURSES) {
  const plan = planLessons(c.level, 0);
  // Its start page: own words in both languages, and steps that lead to real pages.
  const hi = COURSE_WELCOME[c.level];
  ok(hi?.aim && hi.tips.length === 3 && hi.tips.every((t) => t.title.en && t.title.vi && t.text.en && t.text.vi), `${c.level}: start page words`);
  for (const l of hi.tips.flatMap((t) => t.links ?? [])) links.set(l.href, `${c.level} start page`);
  const facts = { email: false, details: false, levelCheck: false, words: 0, handedIn: 0, lessons: [] as string[] };
  const steps = startSteps(c.level, facts);
  for (const s of steps.filter((x) => x.id === "prep" || x.id === "homework")) ok(coursePost(`course-${s.href.split("/").pop()}`), `${c.level}: start step ${s.href}`);
  ok(steps.every((s) => !s.done) && startSteps(c.level, { email: true, details: null, levelCheck: true, words: 5, handedIn: 1, lessons: [`course-${courseClasses(c)[0].code.toLowerCase()}-prep`] }).every((s) => s.done), `${c.level}: start steps tick`);
  ok(plan.length === c.classes, `${c.level}: ${plan.length} lessons, the course has ${c.classes}`);
  ok(new Set(plan.map((l) => lessonKey(l.topic))).size === plan.length, `${c.level}: two lessons share a topic`);
  // A Monday and Thursday class without holidays must give exactly the dates of the course homework plan.
  const std = classDates(plan.length, "2027-06-07", PATTERNS["Mon Thu"], []).dates;
  const old = buildHomeworkPlan(c, "2027-06-07");
  const mine = homeworkFor(c, (t) => std[plan.findIndex((l) => l.topic === t)]?.date);
  ok(old.length === mine.length && old.every((t, i) => t.item === mine[i].item && (t.dueIso === mine[i].dueIso || t.dueIso > "2027-08-31")), `${c.level}: Monday and Thursday homework differs from the course plan`);

  for (const [name, slots] of Object.entries(PATTERNS))
    for (const start of starts) {
      const at = `${c.level}, ${name}, from ${start}`;
      const breaks = HOLIDAYS.filter((h) => h.usual);
      const { dates, skipped } = classDates(plan.length, start, slots, breaks);
      ok(dates.length === plan.length, `${at}: ${dates.length} dates`);
      ok(dates.every((d, i) => d.date >= start && (!i || d.date > dates[i - 1].date)), `${at}: dates out of order`);
      ok(dates.every((d) => slots.some((s) => s.day === weekdayMon0(d.date) && s.time === d.time)), `${at}: wrong weekday`);
      ok(dates.every((d) => !holidaysBetween(d.date, d.date).some((h) => h.usual)), `${at}: class on a holiday`);
      ok(skipped.every((s) => holidaysBetween(s.date, s.date).length), `${at}: a normal day was skipped`);
      const on = new Map(plan.map((l, i) => [l.topic, dates[i].date]));
      const cd = courseDates(c, (t) => on.get(t));
      courseClasses(c).forEach((k, i) => {
        for (const h of k.homework) {
          const d = [...cd].length && cd.get(`${k.week.no}-${h.day}`)!;
          ok(d && d >= dates[i].date, `${at}: homework before its class (lesson ${k.no})`);
          ok(!dates[i + 2] || d === dates[i].date || (d as string) < dates[i + 2].date, `${at}: homework after the class after next (lesson ${k.no})`);
        }
      });
      for (const t of [...homeworkFor(c, (x) => on.get(x)), ...sheetTasks(c, (x) => on.get(x))]) {
        ok(t.instructions.length <= 4000, `${at}: ${t.item} instructions are ${t.instructions.length} long`);
        ok(t.title.length <= 200 && t.dueIso >= t.firstIso && coursePost(t.item), `${at}: ${t.item} is not a real task`);
        ok(todayLine(t.instructions, Date.parse(t.firstIso) + 3600_000), `${at}: ${t.item} has no line for its first day`);
      }
      // Called off: everything from lesson 5 moves one class later, nothing falls on a holiday, the rest stays.
      const pushed = pushBack(dates.slice(4), breaks);
      ok(pushed.length === dates.length - 4 && pushed.every((d, i) => i === pushed.length - 1 || d.date === dates[i + 5].date), `${at}: pushing back`);
      ok(pushed[pushed.length - 1].date > dates[dates.length - 1].date && slotsOf(dates).some((s) => s.day === weekdayMon0(pushed[pushed.length - 1].date)), `${at}: last lesson after pushing back`);
    }

  // Every day of the course has something to do, in every kind of week, and no day is a mountain.
  for (const [name, slots] of Object.entries(PATTERNS)) {
    const { dates } = classDates(plan.length, "2027-01-04", slots, HOLIDAYS.filter((h) => h.usual));
    const ls = timetableLessons([{ id: "x", name: "X", course: c.level }], plan.map((l, i) => ({ id: String(i), class_id: "x", starts_at: dates[i].startsIso, minutes: l.minutes, topic: l.topic, place: null })));
    const days = dayPlans(ls);
    const at = `${c.level}, ${name}, day plan`;
    ok(days.length === (Date.parse(dates[dates.length - 1].date) - Date.parse(dates[0].date)) / 86_400_000 + 5, `${at}: a day is missing`);
    ok(days.every((d) => d.items.some((i) => i.kind !== "class")), `${at}: an empty day`);
    ok(days.filter((d) => d.items.some((i) => i.kind === "class")).length === plan.length, `${at}: classes`);
    ok(days.every((d) => d.items.every((i) => i.text && !/undefined/.test(i.text + (i.href ?? "")))), `${at}: a strange line`);
    for (const d of days) for (const i of d.items) if (i.href && !i.href.startsWith("/lesson/")) links.set(i.href, at);
    const max = Math.max(...days.map((d) => d.study)), mean = days.reduce((n, d) => n + d.study, 0) / days.length;
    if (process.env.SHOW) console.log(c.level.padEnd(3), name.padEnd(14), `${days.length} days, mean ${Math.round(mean)} min, most ${max} min (${days.find((d) => d.study === max)!.items.map((i) => `${i.kind} ${i.minutes}`).join(", ")})`);
    if (slots.length <= 3) ok(max <= (slots.length < 3 ? 120 : 170), `${at}: ${max} minutes in one day`);
  }

  // By topic: an extra lesson in the middle and a swapped pair don't change which lesson is which.
  const rows = plan.map((l, i) => ({ id: String(i), class_id: "x", starts_at: std[i].startsIso, minutes: l.minutes, topic: l.topic as string | null, place: null }));
  rows.push({ id: "extra", class_id: "x", starts_at: fromVn(addDays(std[2].date, 1), "10:00")!, minutes: 60, topic: "Extra help", place: null });
  [rows[3].starts_at, rows[4].starts_at] = [rows[4].starts_at, rows[3].starts_at];
  const m = matchLessons(c.level, rows);
  ok(!m.has("extra") && plan.every((_, i) => m.get(String(i))?.no === i + 1), `${c.level}: matching by topic`);
  ok([...matchLessons(c.level, rows.slice(0, 5).map((r) => ({ ...r, topic: "typed by hand" }))).values()].length === 5, `${c.level}: matching by order`);

  for (const l of timetableLessons([{ id: "x", name: "X", course: c.level }], rows)) if (l.id !== "extra") ok(l.work?.read.length && l.work.more.length && l.inClass?.length, `${c.level} lesson ${l.no}: nothing to read or practise`);
  for (const k of courseClasses(c)) {
    const w = lessonWork(c.level, k);
    for (const r of [...w.before, ...w.read, ...w.more]) { links.set(r.href, `${c.level} lesson ${k.no}`); ok(r.label && !/undefined/.test(r.label + r.href), `${c.level} lesson ${k.no}: ${r.label}`); }
    const all = [...w.before, ...w.read, ...w.more].map((r) => r.href);
    ok(new Set(all).size === all.length, `${c.level} lesson ${k.no}: the same page twice`);
  }
}

const routes = new Set(["/library", "/tips", "/tests/progress", "/student/words", "/play", "/tests", "/speaking/mock", "/speaking", "/writing", "/writing/guide", "/ielts"]);
const refIds = new Set(COURSE_UNITS.flatMap((u) => [`grammar#g-${u.code.toLowerCase()}`, `vocabulary#v-${u.code.toLowerCase()}`]));
const items = new Set([...COURSE_UNITS, ...COURSE_CHECKS].map((u) => coreItemHref(u.code)));
for (const [href, where] of links) {
  const p = href.split(/[?#]/)[0];
  const core = /^\/books\/core-(grammar|vocabulary)\/([a-c][12])(#.+)?$/.exec(href);
  const ch = /^\/books\/(reading|listening|grammar|vocabulary)\/(\d+)$/.exec(p);
  const unit = /^\/course\/\w\w\/(.+)$/.exec(p);
  const real = routes.has(p) || items.has(p) || (core && (!core[3] || refIds.has(core[1] + core[3]))) || (/^\/books\/(grammar|vocabulary)$/.test(p)) || (ch && chaptersOf(bookOf(ch[1])!).some((x) => String(x.c.no) === ch[2] && x.c.body)) || (unit && coursePost(`course-${unit[1]}`)) || /^\/course\/(\w\w)$/.test(p) || (/^\/ielts\/practice\/(reading|listening)\/([\w-]+)\/\d$/.test(p) && fs.existsSync(`src/lib/ielts-tests/${p.split("/")[3]}`)) || /^\/tests\/mock\/mock-\d+$/.test(p);
  ok(real, `${where}: no such page ${href}`);
}
ok(!cleanSlots([T(1), T(1)]) && !cleanSlots([{ day: 7, time: "18:00" }]) && !cleanSlots([{ day: 1, time: "25:00" }]) && !cleanSlots([]), "bad class days are refused");
ok(HOLIDAYS.every((h, i) => h.from <= h.to && (!i || h.from > HOLIDAYS[i - 1].to)), "holidays are in order");

(async () => {
  if (process.env.BASE) {
    const ids = new Map<string, string>();
    for (const href of links.keys()) {
      const [p, hash] = href.split("#");
      if (!ids.has(p)) {
        const r = await fetch(process.env.BASE + p, { headers: { cookie: process.env.COOKIE ?? "" }, redirect: "manual" });
        ids.set(p, await r.text());
        ok(r.status === 200, `${p}: ${r.status}`);
      }
      if (hash) ok(ids.get(p)!.includes(`id="${hash}"`), `${href}: no such part`);
    }
  }
  console.log(bad ? `${bad} problems` : `All good: ${COURSES.length} courses, ${links.size} different links.`);
  process.exit(bad ? 1 : 0);
})();
