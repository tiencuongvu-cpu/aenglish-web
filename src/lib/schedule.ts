/**
 * Scheduled publishing. A post is LIVE when it is published and its published_at time has come;
 * a published post with a future published_at is SCHEDULED: hidden everywhere public until then,
 * and live by itself afterwards (every public reader filters at read time, see publishedPosts()).
 * All dates and times the admin types are Vietnam time (UTC+7, no summer time).
 */

const VN = 7 * 3600_000;
const DAY = 86400_000;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type Timed = { published: boolean; published_at: string | null };

const time = (iso: string | null | undefined) => (iso ? Date.parse(iso) : NaN);

/** Published and its time has come (a published post with no time counts as live). */
export function isLive(p: Timed, now = Date.now()) {
  if (!p.published) return false;
  const t = time(p.published_at);
  return Number.isNaN(t) || t <= now;
}

/** Published, but waiting for a future time. */
export function isScheduled(p: Timed, now = Date.now()) {
  return p.published && time(p.published_at) > now;
}

/** "YYYY-MM-DD" and "H:MM" of an instant in Vietnam time. */
export function vnParts(iso: string | number | Date) {
  const d = new Date(new Date(iso).getTime() + VN);
  return { date: d.toISOString().slice(0, 10), time: `${d.getUTCHours()}:${String(d.getUTCMinutes()).padStart(2, "0")}`, hh: d.toISOString().slice(11, 16) };
}

/** Today's date in Vietnam, "YYYY-MM-DD". */
export function vnToday(now = Date.now()) {
  return vnParts(now).date;
}

/** A Vietnam date ("2026-12-21") and time ("7:00" or "07:00") as an ISO instant; null if not valid. */
export function fromVn(date: string, hhmm = "07:00"): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim() || "07:00");
  if (!m || Number(m[1]) > 23 || Number(m[2]) > 59) return null;
  const t = Date.parse(`${date}T${m[1].padStart(2, "0")}:${m[2]}:00+07:00`);
  if (Number.isNaN(t) || new Date(t + VN).toISOString().slice(0, 10) !== date) return null; // e.g. 31 Feb
  return new Date(t).toISOString();
}

/** "Mon 21 Dec 7:00" in Vietnam time. */
export function fmtVnShort(iso: string) {
  const d = new Date(Date.parse(iso) + VN);
  return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCHours()}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
}

/** Add whole days to a "YYYY-MM-DD" date. */
export function addDays(date: string, n: number) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
}

/** 0 = Monday … 6 = Sunday, for a "YYYY-MM-DD" date. */
export function weekdayMon0(date: string) {
  return (new Date(`${date}T00:00:00Z`).getUTCDay() + 6) % 7;
}

export type PublishMode = "draft" | "now" | "schedule";

/**
 * What the post editor's publish choice means for the database row.
 * New form fields: mode (draft | now | schedule), date (YYYY-MM-DD) and time (HH:MM), Vietnam time.
 * Older forms (a "published" checkbox and a "published_at" date) still work.
 */
export function publishFields(
  get: (k: string) => string,
  now = Date.now(),
): { published: boolean; published_at: string | null; mode: PublishMode; error?: string } {
  const mode = get("mode");
  if (!mode) {
    // Old editor: checkbox + "Date shown" (8:00 Vietnam time), never in the future.
    const published = get("published") === "on";
    const at = get("published_at") ? fromVn(get("published_at"), "08:00") : null;
    return { published, mode: published ? "now" : "draft", published_at: published ? new Date(Math.min(at ? Date.parse(at) : now, now)).toISOString() : null };
  }
  const date = get("date");
  const at = date ? fromVn(date, get("time") || "07:00") : null;
  if (date && !at) return { published: false, published_at: null, mode: "draft", error: "That date or time is not valid." };
  if (mode === "draft") return { published: false, published_at: at, mode };
  if (mode === "schedule") {
    if (!at) return { published: false, published_at: null, mode, error: "Choose the day and time it should go live." };
    if (Date.parse(at) <= now) return { published: false, published_at: null, mode, error: "That time has already passed. Choose a later time, or Publish now." };
    return { published: true, published_at: at, mode };
  }
  if (mode === "now") {
    // "Date shown" may be today or earlier (an old lesson); a future date becomes now (use Schedule for that).
    return { published: true, published_at: new Date(Math.min(at ? Date.parse(at) : now, now)).toISOString(), mode };
  }
  return { published: false, published_at: null, mode: "draft", error: "Choose Draft, Publish now or Schedule." };
}
