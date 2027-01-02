/**
 * The timetable of a whole ADSAT course (Vu, 2 Jan 2027): a first day, the days of the week and a time become every lesson of the
 * course, in order, around public holidays. Pure, so the form shows the same dates that the server saves.
 * A lesson's topic starts with "Tuần 3, buổi 1: …": that is how it is found again when the timetable is set once more or moved.
 */
export type Slot = { day: number; time: string }; // 0 = Monday … 6 = Sunday, "19:00"
export type Break = { from: string; to: string; name: string };
export type PlanLesson = { week: number; n: number; title: string };
export type Placed = PlanLesson & { date: string; time: string; iso: string };

const DAY = 86_400_000;
export const DAYS = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"];
export const addDay = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
export const dow = (d: string) => (new Date(`${d}T00:00:00Z`).getUTCDay() + 6) % 7;
export const isDay = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(`${d}T00:00:00Z`)) && addDay(d, 0) === d;
export const isTime = (t: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
/** Vietnam time has no daylight saving, so a day and a clock time are one instant. */
export const isoOf = (d: string, t: string) => new Date(`${d}T${t}:00+07:00`).toISOString();
export const partsOf = (iso: string) => { const s = new Date(Date.parse(iso) + 7 * 3600_000).toISOString(); return { date: s.slice(0, 10), time: s.slice(11, 16) }; };
export const dm = (d: string) => `${+d.slice(8)}/${+d.slice(5, 7)}`;

/** Days off for everyone. Tết 2027: the days off announced for public offices; a class can add its own, longer break. */
const MOVING: Break[] = [
  { from: "2027-02-04", to: "2027-02-10", name: "Tết Nguyên đán" },
  { from: "2027-04-16", to: "2027-04-16", name: "Giỗ Tổ Hùng Vương" },
  { from: "2028-01-24", to: "2028-01-30", name: "Tết Nguyên đán" },
  { from: "2028-04-04", to: "2028-04-04", name: "Giỗ Tổ Hùng Vương" },
];
export function holidays(from: string, to: string): Break[] {
  const out = [...MOVING];
  for (let y = +from.slice(0, 4); y <= +to.slice(0, 4); y++) out.push({ from: `${y}-01-01`, to: `${y}-01-01`, name: "Tết Dương lịch" }, { from: `${y}-04-30`, to: `${y}-05-01`, name: "30/4 và 1/5" }, { from: `${y}-09-02`, to: `${y}-09-03`, name: "Quốc khánh" });
  return out.filter((b) => b.to >= from && b.from <= to).sort((a, b) => a.from.localeCompare(b.from));
}
export const offOn = (d: string, breaks: Break[]) => breaks.find((b) => b.from <= d && d <= b.to);

/** Two lessons a week come from the course. A class that meets more often may use the others to go over the homework. */
const MORE = ["Chữa bài tập, ôn sổ lỗi", "Luyện đề có giờ", "Hỏi đáp, luyện thêm"];
export const lessonList = (titles: string[][], perWeek = 2): PlanLesson[] =>
  titles.flatMap((t, i) => [...t, ...MORE.slice(0, Math.max(0, perWeek - t.length))].map((title, j) => ({ week: i + 1, n: j + 1, title })));
export const keyOf = (l: { week: number; n: number }) => `${l.week}.${l.n}`;
export const topicOf = (l: PlanLesson) => `Tuần ${l.week}, buổi ${l.n}: ${l.title}`.slice(0, 200);
export const keyIn = (topic: string | null | undefined) => { const m = /^Tuần (\d+), buổi (\d)/.exec(topic ?? ""); return m ? `${+m[1]}.${m[2]}` : null; };

const LIMIT = 800; // days looked through, so a break without an end can never loop for ever
const sorted = (s: Slot[]) => [...s].sort((a, b) => a.time.localeCompare(b.time));
/** Each lesson in turn on the next day the class meets. */
export function place(list: PlanLesson[], start: string, slots: Slot[], breaks: Break[]): Placed[] {
  const out: Placed[] = [], S = sorted(slots);
  for (let i = 0; i < LIMIT && out.length < list.length && S.length; i++) {
    const date = addDay(start, i);
    if (offOn(date, breaks)) continue;
    for (const s of S) if (s.day === dow(date) && out.length < list.length) out.push({ ...list[out.length], date, time: s.time, iso: isoOf(date, s.time) });
  }
  return out;
}
/** The next time this class meets after an instant. */
export function nextSlot(after: string, slots: Slot[], breaks: Break[]): string | null {
  const S = sorted(slots), from = partsOf(after).date;
  for (let i = 0; i < LIMIT && S.length; i++) {
    const date = addDay(from, i);
    if (offOn(date, breaks)) continue;
    for (const s of S) if (s.day === dow(date) && Date.parse(isoOf(date, s.time)) > Date.parse(after)) return isoOf(date, s.time);
  }
  return null;
}
/** The days and times a class usually meets, read from its lessons: one moved lesson does not count. */
export function slotsOf(starts: string[]): Slot[] {
  const n = new Map<string, number>();
  for (const s of starts) { const p = partsOf(s), k = `${dow(p.date)} ${p.time}`; n.set(k, (n.get(k) ?? 0) + 1); }
  const top = Math.max(0, ...n.values());
  return [...n].filter(([, c]) => c >= top / 2).map(([k]) => ({ day: +k[0], time: k.slice(2) })).sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));
}
/** "Thứ Ba và thứ Bảy, 19:00", or each day with its own time. */
export function slotsVi(slots: Slot[]) {
  const same = new Set(slots.map((s) => s.time)).size === 1, L = slots.map((s, i) => `${i ? DAYS[s.day].replace(/^T|^C/, (x) => x.toLowerCase()) : DAYS[s.day]}${same ? "" : ` ${s.time}`}`);
  return L.length ? `${L.length > 1 ? `${L.slice(0, -1).join(", ")} và ${L.at(-1)}` : L[0]}${same ? `, ${slots[0].time}` : ""}` : "";
}
export const clash = (a: { at: number; min: number }, b: { at: number; min: number }) => a.at < b.at + b.min * 60_000 && b.at < a.at + a.min * 60_000;

export type Have = { id: string; starts_at: string; minutes: number; topic: string | null; place: string | null; used: boolean }; // used: has a register, notes or files
export type Change = { save: { id: string | null; starts_at: string; topic: string; place: string | null }[]; drop: string[]; held: number; kept: number };
/**
 * What saving a timetable does to the lessons a class already has. A lesson already taught stays. A lesson of the plan that is still
 * to come moves to its new time with its notes and files. A lesson of an older plan with nothing in it goes. The teacher's own lessons stay.
 */
export function change(have: Have[], list: PlanLesson[], start: string, slots: Slot[], breaks: Break[], now = Date.now()): Change & { placed: Placed[] } {
  const over = (h: Have) => Date.parse(h.starts_at) + h.minutes * 60_000 <= now, day = (h: Have) => partsOf(h.starts_at).date;
  const plan = have.filter((h) => keyIn(h.topic)), taught = plan.filter((h) => over(h) && (h.used || day(h) < start)), done = new Set(taught.map((h) => keyIn(h.topic)));
  const after = taught.reduce((m, h) => (addDay(day(h), 1) > m ? addDay(day(h), 1) : m), start);
  const placed = place(list.filter((l) => !done.has(keyOf(l))), after, slots, breaks);
  const open = plan.filter((h) => !taught.includes(h)), own = have.filter((h) => !keyIn(h.topic)), taken = new Set<string>();
  const save = placed.map((p) => {
    const old = open.find((h) => keyIn(h.topic) === keyOf(p) && !taken.has(h.id)) ?? own.find((h) => Date.parse(h.starts_at) === Date.parse(p.iso) && !taken.has(h.id));
    if (old) taken.add(old.id);
    return { id: old?.id ?? null, starts_at: p.iso, topic: old && keyIn(old.topic) ? old.topic! : topicOf(p), place: old?.place ?? null };
  });
  const left = open.filter((h) => !taken.has(h.id));
  return { placed, save, drop: left.filter((h) => !h.used).map((h) => h.id), held: taught.length, kept: left.filter((h) => h.used).length + own.filter((h) => !taken.has(h.id) && !over(h)).length };
}
/** One lesson does not take place: it and every lesson after it move to the next time the class meets. */
export function postpone<T extends { id: string; starts_at: string }>(lessons: T[], id: string, slots: Slot[], breaks: Break[]): { id: string; starts_at: string }[] | null {
  const L = [...lessons].sort((a, b) => a.starts_at.localeCompare(b.starts_at)), i = L.findIndex((l) => l.id === id), end = i < 0 ? null : nextSlot(L.at(-1)!.starts_at, slots, breaks);
  return end ? L.slice(i).map((l, j, rest) => ({ id: l.id, starts_at: rest[j + 1]?.starts_at ?? end })) : null;
}
