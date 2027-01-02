/** JITI_ALIAS='{"@":"'$PWD'/src"}' npx jiti scripts/andsat/check-day-plan.ts : every day of a course has work, no day is overloaded, every chapter of the course is read, every vocabulary unit comes once as new, in order. */
import assert from "node:assert/strict";
import { dayPlan } from "../../src/lib/andsat/day-plan";
import { addDay, holidays, lessonList, place, topicOf } from "../../src/lib/andsat/timetable";
import { courseKit } from "../../src/lib/andsat/weeks";

for (const [course, days, per] of [["S15", [1, 3], 2], ["S15", [1, 5], 2], ["S15", [5, 6], 2], ["S15", [6], 2], ["S15", [0, 2, 4], 3], ["S16", [1, 3], 2], ["S16", [1, 5], 2], ["S16", [0, 2, 4], 2]] as const) {
  const kit = courseKit(course, false), say = `${course} ${days} ${per}`;
  const P = place(lessonList(kit.map((w) => w.lessons.map((l) => l.title)), per), "2027-01-04", days.map((day) => ({ day, time: "19:00" })), holidays("2027-01-01", "2027-12-31"));
  const D = dayPlan(course, P.map((p) => ({ starts_at: p.iso, topic: topicOf(p) }))), by = new Map(D.map((d) => [d.date, d]));
  assert.equal(by.size, D.length, `${say}: a day is there twice`);
  for (let d = P[0].date; d <= P.at(-1)!.date; d = addDay(d, 1)) assert.ok(by.get(d)?.items.length, `${say}: nothing to do on ${d}`);
  const heavy = D.map((d) => [d.date, d.items.reduce((a, x) => a + x.min, 0)] as const).filter(([, m]) => m > 150);
  assert.equal(heavy.length, 0, `${say}: too much on ${heavy.join(" ")}`);
  const read = new Set(D.flatMap((d) => d.items.map((x) => x.href)));
  assert.equal(D.flatMap((d) => d.items).filter((x) => x.min === 134).length, D.flatMap((d) => d.items).filter((x) => /^Mock test/.test(x.t)).length);
  const fresh = D.flatMap((d) => d.items.flatMap((x) => { const m = /^Từ vựng, bài (\d+)$/.exec(x.t); return m ? [+m[1]] : []; })), voc = kit.flatMap((w) => w.voc);
  assert.deepEqual(fresh, voc.slice(0, fresh.length), `${say}: vocabulary out of order`);
  assert.equal(fresh.length, voc.length, `${say}: vocabulary units left out`);
  for (const w of kit) for (const l of w.lessons) for (const b of l.books) for (const c of b.chapters) assert.ok(read.has(c.href), `${say}: ${b.name} ${c.n} is never read`);
}
console.log("day plan: ok");
