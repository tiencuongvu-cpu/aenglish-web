/**
 * Online classes (Vu, 17 Dec 2026): each lesson on the timetable gets a "Join class" button. The link is
 * the lesson's own meeting link (if the teacher put one in "Room or meeting link") or the class's link
 * (class_rooms). The join page opens 15 minutes before the start and closes when the lesson ends.
 */

/** Meeting services we send students to. Anything else is treated as a room name, not a link. */
const MEET_HOSTS = [
  /^meet\.google\.com$/,
  /^([a-z0-9-]+\.)?zoom\.us$/,
  /^teams\.microsoft\.com$/,
  /^teams\.live\.com$/,
  /^meet\.jit\.si$/,
];

export function meetLink(v: string | null | undefined): string | null {
  const s = (v ?? "").trim();
  if (!/^https:\/\//i.test(s) || s.length > 500) return null;
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" || u.username || u.password) return null;
    return MEET_HOSTS.some((h) => h.test(u.hostname.toLowerCase()))
      ? u.toString()
      : null;
  } catch {
    return null;
  }
}

export function meetService(url: string): string {
  const h = new URL(url).hostname;
  if (h.includes("google")) return "Google Meet";
  if (h.includes("zoom")) return "Zoom";
  if (h.includes("teams")) return "Microsoft Teams";
  return "Jitsi";
}

export const OPEN_BEFORE_MIN = 15;
export const LATE_AFTER_MIN = 10;

export type LessonTime = { starts_at: string; minutes: number };
export type LessonState = "soon" | "open" | "over";

export function lessonState(s: LessonTime, now = Date.now()): LessonState {
  const start = new Date(s.starts_at).getTime();
  if (now < start - OPEN_BEFORE_MIN * 60_000) return "soon";
  if (now <= start + s.minutes * 60_000) return "open";
  return "over";
}

/** present if they joined by 10 minutes after the start, otherwise late. */
export function joinStatus(s: LessonTime, at = Date.now()): "present" | "late" {
  return at > new Date(s.starts_at).getTime() + LATE_AFTER_MIN * 60_000
    ? "late"
    : "present";
}

export const lessonWhen = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));

export const vnClock = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));

/** "in 2 days", "in 3 hours", "in 12 minutes" (for a lesson that has not opened yet). */
export function startsIn(iso: string, now = Date.now()): string {
  const min = Math.max(1, Math.round((new Date(iso).getTime() - now) / 60_000));
  if (min < 60) return `in ${min} minute${min === 1 ? "" : "s"}`;
  const h = Math.round(min / 60);
  if (h < 36) return `in ${h} hour${h === 1 ? "" : "s"}`;
  const d = Math.round(h / 24);
  return `in ${d} days`;
}
