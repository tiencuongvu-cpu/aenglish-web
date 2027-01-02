/** npx jiti scripts/andsat/check-timetable.ts : the dates of a whole course, and what happens when it is set again or moved. */
import assert from "node:assert/strict";
import { change, holidays, lessonList, offOn, partsOf, place, postpone, slotsOf, slotsVi, topicOf, type Have } from "../../src/lib/andsat/timetable";

const titles = Array.from({ length: 8 }, (_, i) => [`A${i + 1}`, `B${i + 1}`]), slots = [{ day: 1, time: "19:00" }, { day: 5, time: "09:00" }], off = holidays("2027-01-01", "2027-12-31");
const at = (d: string) => Date.parse(`${d}T12:00:00+07:00`);
const P = place(lessonList(titles), "2027-01-07", slots, off);
assert.equal(P.length, 16);
assert.deepEqual([P[0].date, P[1].date], ["2027-01-09", "2027-01-12"]); // starts on a Thursday: the first lesson is Saturday
assert.ok(P.every((p) => !offOn(p.date, off)) && !P.some((p) => p.date === "2027-02-06" || p.date === "2027-02-09"));
assert.ok(P.every((p, i) => !i || p.iso > P[i - 1].iso));
assert.equal(P[0].iso, "2027-01-09T02:00:00.000Z");
assert.equal(lessonList(titles, 3).length, 24);
assert.equal(topicOf(lessonList(titles, 3)[2]), "Tuần 1, buổi 3: Chữa bài tập, ôn sổ lỗi");
assert.equal(place(lessonList(titles), "2027-01-07", [], off).length, 0);
assert.equal(place(lessonList(titles), "2027-01-07", slots, [{ from: "2027-01-01", to: "9999-01-01", name: "x" }]).length, 0);

const have: Have[] = P.map((p, i) => ({ id: `s${i}`, starts_at: p.iso, minutes: 90, topic: topicOf(p), place: null, used: i < 3 }));
// Set again after three lessons taught, now Monday and Wednesday: the taught ones stay, every other keeps its own id.
const c = change(have, lessonList(titles), "2027-01-18", [{ day: 0, time: "18:00" }, { day: 2, time: "18:00" }], off, at("2027-01-17"));
assert.equal(c.held, 3); assert.equal(c.save.length, 13); assert.equal(c.drop.length, 0);
assert.deepEqual(c.save.map((s) => s.id), have.slice(3).map((h) => h.id));
assert.equal(partsOf(c.save[0].starts_at).date, "2027-01-18");
// The same timetable saved twice changes nothing, even with an early first day.
const same = change(have, lessonList(titles), "2027-01-07", slots, off, at("2027-01-17"));
assert.deepEqual(same.save.map((s) => [s.id, s.starts_at]), have.slice(3).map((h) => [h.id, h.starts_at]));
// From three lessons a week back to two: the empty third ones go, one with files stays; the teacher's own lesson stays.
const three = place(lessonList(titles, 3), "2027-01-07", [...slots, { day: 3, time: "19:00" }], off).map((p, i) => ({ id: `t${i}`, starts_at: p.iso, minutes: 90, topic: topicOf(p), place: null, used: i === 2 }));
const d = change([...three, { id: "own", starts_at: "2027-03-07T02:00:00.000Z", minutes: 60, topic: "Ngày hội", place: null, used: false }], lessonList(titles), "2027-01-07", slots, off, at("2027-01-02"));
assert.equal(d.drop.length, 7); assert.equal(d.kept, 2);
// A wrong first day, corrected before any register: nothing is counted as taught.
assert.equal(change(have.map((h) => ({ ...h, used: false })), lessonList(titles), "2027-01-07", slots, off, at("2027-01-17")).held, 0);
// Postponed: the order stays, the last lesson takes the next free day, nothing before it moves.
const q = postpone(have, "s4", slotsOf(have.map((h) => h.starts_at)), off)!;
assert.equal(q.length, 12); assert.equal(q[0].starts_at, have[5].starts_at); assert.ok(q.at(-1)!.starts_at > have[15].starts_at);
assert.equal(postpone(have, "none", slots, off), null);
assert.equal(slotsVi(slotsOf(have.map((h) => h.starts_at))), "Thứ Ba 19:00 và thứ Bảy 09:00");
assert.equal(slotsVi([{ day: 1, time: "19:00" }, { day: 6, time: "19:00" }]), "Thứ Ba và chủ nhật, 19:00");
console.log("timetable: ok");
