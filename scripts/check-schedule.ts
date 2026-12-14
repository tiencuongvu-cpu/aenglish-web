/**
 * Checks scheduled publishing, the content calendar and the lesson-view sums (pure logic, no database).
 * Run: npx jiti scripts/check-schedule.ts
 */
import { buildCalendar, gridRange, parseMonth, shiftMonth, type CalPost } from "../src/lib/calendar";
import { addDays, fmtVnShort, fromVn, isLive, isScheduled, publishFields, vnParts, vnToday, weekdayMon0 } from "../src/lib/schedule";
import { studyDaysByKind, viewStats } from "../src/lib/stats";

let bad = 0;
let n = 0;
const eq = (got: unknown, want: unknown, what: string) => {
  n++;
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    bad++;
    console.error(`✗ ${what}\n    got  ${JSON.stringify(got)}\n    want ${JSON.stringify(want)}`);
  }
};

// A fixed "now": Monday 14 Dec 2026, 10:00 in Vietnam (03:00 UTC).
const NOW = Date.parse("2026-12-14T03:00:00Z");

// --- time helpers (Vietnam time, UTC+7)
eq(fromVn("2026-12-21", "7:00"), "2026-12-21T00:00:00.000Z", "fromVn 7:00 VN = 00:00 UTC");
eq(fromVn("2026-12-21", "06:30"), "2026-12-20T23:30:00.000Z", "fromVn early morning is the day before in UTC");
eq(fromVn("2026-02-31", "07:00"), null, "fromVn rejects 31 Feb");
eq(fromVn("2026-12-21", "25:00"), null, "fromVn rejects 25:00");
eq(fromVn("21/12/2026", "07:00"), null, "fromVn rejects other date formats");
eq(fmtVnShort("2026-12-21T00:00:00.000Z"), "Mon 21 Dec 7:00", "badge text");
eq(fmtVnShort("2026-12-24T13:05:00.000Z"), "Thu 24 Dec 20:05", "badge text, evening");
eq(vnParts("2026-12-13T18:00:00Z"), { date: "2026-12-14", time: "1:00", hh: "01:00" }, "vnParts crosses midnight");
eq(vnToday(NOW), "2026-12-14", "vnToday");
eq(vnToday(Date.parse("2026-12-14T17:30:00Z")), "2026-12-15", "vnToday after 17:00 UTC is tomorrow in Vietnam");
eq(weekdayMon0("2026-12-14"), 0, "14 Dec 2026 is a Monday");
eq(weekdayMon0("2026-12-20"), 6, "20 Dec 2026 is a Sunday");
eq(addDays("2026-12-31", 1), "2027-01-01", "addDays over the new year");

// --- live / scheduled
const future = { published: true, published_at: "2026-12-21T00:00:00Z" };
const past = { published: true, published_at: "2026-12-07T00:00:00Z" };
eq([isLive(future, NOW), isScheduled(future, NOW)], [false, true], "future published post is scheduled, not live");
eq([isLive(past, NOW), isScheduled(past, NOW)], [true, false], "past published post is live");
eq([isLive({ published: true, published_at: null }, NOW), isScheduled({ published: true, published_at: null }, NOW)], [true, false], "published with no time is live");
eq([isLive({ published: false, published_at: "2026-12-01T00:00:00Z" }, NOW), isScheduled({ published: false, published_at: "2026-12-21T00:00:00Z" }, NOW)], [false, false], "a draft is never live or scheduled");
eq(isLive(future, Date.parse("2026-12-21T00:00:00Z")), true, "goes live exactly at its time, with nobody pressing anything");

// --- the editor's choice -> database row
const form = (o: Record<string, string>) => (k: string) => o[k] ?? "";
eq(publishFields(form({ mode: "draft" }), NOW), { published: false, published_at: null, mode: "draft" }, "draft without date");
eq(publishFields(form({ mode: "draft", date: "2026-12-21", time: "07:00" }), NOW), { published: false, published_at: "2026-12-21T00:00:00.000Z", mode: "draft" }, "draft keeps its planned date");
eq(publishFields(form({ mode: "now" }), NOW), { published: true, published_at: new Date(NOW).toISOString(), mode: "now" }, "publish now");
eq(publishFields(form({ mode: "now", date: "2026-01-05", time: "07:00" }), NOW), { published: true, published_at: "2026-01-05T00:00:00.000Z", mode: "now" }, "publish now with an older date shown");
eq(publishFields(form({ mode: "now", date: "2026-12-30", time: "07:00" }), NOW).published_at, new Date(NOW).toISOString(), "publish now never makes a future time");
eq(publishFields(form({ mode: "schedule", date: "2026-12-21", time: "07:00" }), NOW), { published: true, published_at: "2026-12-21T00:00:00.000Z", mode: "schedule" }, "schedule");
eq(!!publishFields(form({ mode: "schedule", date: "2026-12-14", time: "09:00" }), NOW).error, true, "schedule in the past is refused");
eq(!!publishFields(form({ mode: "schedule" }), NOW).error, true, "schedule needs a date");
eq(!!publishFields(form({ mode: "now", date: "2026-13-01" }), NOW).error, true, "bad date is refused");
eq(publishFields(form({ published: "on", published_at: "2026-12-07" }), NOW), { published: true, mode: "now", published_at: "2026-12-07T01:00:00.000Z" }, "old checkbox form still works");
eq(publishFields(form({}), NOW), { published: false, mode: "draft", published_at: null }, "old form, unticked = draft");

// --- calendar
eq(parseMonth("2026-12", NOW), "2026-12", "month param");
eq(parseMonth("2026-13", NOW), "2026-12", "bad month -> this month");
eq(parseMonth(undefined, NOW), "2026-12", "no month -> this month");
eq([shiftMonth("2026-12", 1), shiftMonth("2026-01", -1)], ["2027-01", "2025-12"], "shiftMonth over years");
eq(gridRange("2026-12"), { start: "2026-11-30", end: "2027-01-03" }, "December 2026 grid: Monday 30 Nov to Sunday 3 Jan");
eq(gridRange("2026-02"), { start: "2026-01-26", end: "2026-03-01" }, "February 2026 grid");
const P = (id: string, kind: CalPost["kind"], published: boolean, published_at: string | null, created_at = "2026-12-01T00:00:00Z"): CalPost => ({ id, kind, title: id, level: "B1", published, published_at, created_at });
const days = buildCalendar(
  "2026-12",
  [
    P("live-mon", "news", true, "2026-12-07T00:00:00Z"),
    P("sched-thu", "news", true, "2026-12-17T00:00:00Z"),
    P("draft-mon", "news", false, "2026-12-21T00:00:00Z"),
    P("tip", "blog", true, "2026-12-24T03:00:00Z"),
    P("undated-draft", "blog", false, null, "2026-12-10T05:00:00Z"),
    P("late-evening", "news", true, "2026-12-27T16:30:00Z"), // 23:30 VN on Sunday 27th
  ],
  NOW,
);
const day = (d: string) => days.find((x) => x.date === d)!;
eq(days.length, 35, "5 weeks shown");
eq(day("2026-12-07").items.map((i) => [i.id, i.status]), [["live-mon", "live"]], "live post on its day");
eq(day("2026-12-17").items.map((i) => [i.id, i.status, i.time]), [["sched-thu", "scheduled", "7:00"]], "scheduled post with its time");
eq(day("2026-12-21").items.map((i) => i.status), ["draft"], "draft by its date shown");
eq(day("2026-12-10").items.map((i) => i.id), ["undated-draft"], "undated draft on the day it was written");
eq(day("2026-12-27").items.map((i) => i.id), ["late-evening"], "Vietnam date, not UTC date");
eq(day("2026-12-14").isToday, true, "today is marked");
eq(day("2026-12-14").slot, "news", "empty Monday today -> add lesson");
eq(day("2026-12-07").slot, null, "past Monday: no add link");
eq(day("2026-12-17").slot, null, "Thursday with a scheduled lesson: no add link");
eq(day("2026-12-21").slot, null, "Monday with a draft lesson: no add link");
eq(day("2026-12-24").slot, "topic", "Thursday with only a study tip still needs a lesson");
eq(day("2026-12-28").slot, "news", "empty Monday later in the month");
eq(day("2026-12-15").slot, null, "Tuesday is not a lesson day");
eq([day("2026-11-30").inMonth, day("2027-01-03").inMonth], [false, false], "days outside the month are marked");

// --- view sums
const rows = [
  { slug: "a", day: "2026-12-14", views: 5, members: 2 },
  { slug: "a", day: "2026-12-08", views: 3, members: 0 },
  { slug: "b", day: "2026-12-07", views: 4, members: 1 }, // 8 days ago: in 30 days, not in 7
  { slug: "c", day: "2026-11-01", views: 99, members: 9 }, // too old
];
const lessons = [
  { slug: "a", title: "A", kind: "news", level: "B1", published_at: null },
  { slug: "b", title: "B", kind: "news", level: "A2", published_at: null },
  { slug: "d", title: "D", kind: "blog", level: null, published_at: null },
  { slug: "e", title: "E", kind: "shoutout", level: null, published_at: null },
];
const st = viewStats(rows, lessons, NOW);
eq(st.last7, { views: 8, members: 2 }, "last 7 days");
eq(st.last30, { views: 12, members: 3 }, "last 30 days (older rows left out)");
eq([st.perDay.length, st.perDay[0].day, st.perDay[29].day, st.perDay[29].views], [30, "2026-11-15", "2026-12-14", 5], "30 bars ending today");
eq(st.top.map((t) => [t.slug, t.views, t.members]), [["a", 8, 2], ["b", 4, 1]], "top lessons");
eq(st.unseen.map((l) => l.slug), ["d"], "no views: tips and lessons, not Hall of Fame notes");
eq(
  studyDaysByKind([
    { student_id: "s1", day: "2026-12-14", kind: "lesson" },
    { student_id: "s1", day: "2026-12-14", kind: "lesson" },
    { student_id: "s1", day: "2026-12-13", kind: "writing" },
    { student_id: "s2", day: "2026-12-14", kind: "lesson" },
  ]),
  { byKind: { lesson: 2, writing: 1 }, students: 2, studentDays: 3 },
  "study days by kind",
);

console.log(bad ? `${bad} of ${n} checks failed` : `All ${n} checks passed.`);
process.exit(bad ? 1 : 0);
