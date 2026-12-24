const TZ = "Asia/Ho_Chi_Minh";

export function fmtDate(iso: string | null | undefined) {
  if (!iso) return "No deadline";
  return new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(
    new Date(iso),
  );
}

export function fmtDay(iso: string | null | undefined) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
}

/** "in 3 days", "2 hours ago", "overdue by 1 day" style labels for deadlines. */
export function relTime(iso: string | null | undefined, now = Date.now()) {
  if (!iso) return "No deadline";
  const diff = new Date(iso).getTime() - now;
  const abs = Math.abs(diff);
  const h = Math.round(abs / 3600_000);
  const d = Math.round(abs / 86400_000);
  const unit = h < 24 ? `${Math.max(h, 1)} hour${h === 1 ? "" : "s"}` : `${d} day${d === 1 ? "" : "s"}`;
  return diff >= 0 ? `in ${unit}` : `${unit} ago`;
}

export function youtubeEmbed(url: string | null) {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}

export const SKILLS = ["reading", "listening", "speaking", "writing"] as const;
export type Skill = (typeof SKILLS)[number];

export const SKILL_LABEL: Record<string, string> = {
  listening: "Listening",
  speaking: "Speaking",
  reading: "Reading",
  writing: "Writing",
};

/** Colour classes for each skill: [solid, soft background, text] */
export const SKILL_COLOR: Record<string, [string, string, string]> = {
  reading: ["bg-lv-a2", "bg-lime-100", "text-lime-700"],
  listening: ["bg-lv-b1", "bg-sky-100", "text-sky-700"],
  speaking: ["bg-tang-500", "bg-tang-100", "text-tang-600"],
  writing: ["bg-lv-b2", "bg-brand-50", "text-brand-700"],
};

export const LEVELS = ["Pre A1", "A1", "A2", "B1", "B2", "C1", "C2"];

/** The six CEFR levels, from Beginner to Proficiency. */
export const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

/** Every CEFR level a label covers: "B1–C1" -> B1, B2, C1; "A2" -> A2. */
export function levelsCovered(label: string | null | undefined): string[] {
  const order: readonly string[] = CEFR;
  const [a, b] = (label ?? "").toUpperCase().split(/[–-]/).map((x) => order.indexOf(x.trim()));
  if (a < 0) return [];
  return order.slice(a, (b >= a ? b : a) + 1);
}

/** Colour classes for a CEFR level code like "B1" or "B1–B2" (uses the first level). */
export function levelColor(level: string | null | undefined): { solid: string; soft: string; text: string } {
  const l = (level ?? "").toUpperCase();
  if (l.startsWith("G9")) return { solid: "bg-tang-600", soft: "bg-butter-100", text: "text-tang-600" }; // Grade 10 Entrance English
  if (l.startsWith("C2")) return { solid: "bg-lv-c2", soft: "bg-lilac-100", text: "text-lv-c2" };
  if (l.startsWith("C")) return { solid: "bg-lv-c1", soft: "bg-rose-100", text: "text-rose-500" };
  if (l.startsWith("B2")) return { solid: "bg-lv-b2", soft: "bg-brand-50", text: "text-brand-700" };
  if (l.startsWith("B")) return { solid: "bg-lv-b1", soft: "bg-sky-100", text: "text-sky-700" };
  if (l.startsWith("A1") || l.startsWith("PRE")) return { solid: "bg-lv-a1", soft: "bg-butter-100", text: "text-tang-600" };
  return { solid: "bg-lv-a2", soft: "bg-lime-100", text: "text-lime-700" };
}

/** Friendly name: Vietnamese full names put the given name last ("Nguyễn Minh Anh" -> "Minh Anh"). */
export function firstName(full: string | null | undefined) {
  const parts = (full ?? "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "there";
  return parts.length >= 3 ? parts.slice(-2).join(" ") : parts[0];
}

export function initials(full: string | null | undefined) {
  const parts = (full ?? "?").trim().split(/\s+/);
  return ((parts.length > 1 ? parts[parts.length - 2][0] : "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
}
