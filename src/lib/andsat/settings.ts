/**
 * ADSAT's own words and prices, edited in /andsat/admin/noi-dung and /andsat/admin/uu-dai.
 * Kept apart from Aenglish's: one row of site_settings, key "adsat" (everyone may read it, only the admin writes).
 */
import { cache } from "react";
import { getSettingRows } from "@/lib/content/cache";
import type { DsatCourse } from "@/lib/class-course";

/** One line of the honour roll; shown to everyone, so only with the family's yes. */
export type Star = { id: string; name: string; what: string; note: string; on: string };
export type AdsatSettings = {
  /** The bar above every page of the public site; until = last day shown, empty = no end. */
  news: { text: string; link: string; until: string };
  home: { title: string; lead: string };
  contact: { hours: string; reply: string };
  /** Shown with every unpaid bill and on the parent page. */
  pay: { how: string };
  /** Price of each course (0 = not set yet), and one offer for both. */
  price: Record<DsatCourse, number> & { pct: number; offer: string; until: string };
  stars: { list: Star[] };
};
export const ADSAT_DEFAULTS: AdsatSettings = {
  news: { text: "", link: "", until: "" },
  home: { title: "Học Digital SAT để chạm 1450, rồi 1600", lead: "Bài học bằng tiếng Việt, phòng thi thích ứng hai module như thi thật, và mỗi câu đều chỉ rõ vì sao từng đáp án sai." },
  contact: { hours: "", reply: "ADSAT gọi lại trong một ngày làm việc để xếp lớp và báo học phí." },
  pay: { how: "Đóng trực tiếp cho thầy cô, hoặc hỏi thầy cô số tài khoản để chuyển khoản. Nhớ ghi họ tên học sinh và tên lớp." },
  // Vu, 2 Jan 2027: 12 million a course; the same 30% spring offer, with the same last day, as Aenglish.
  price: { S15: 12_000_000, S16: 12_000_000, pct: 30, offer: "Ưu đãi mùa xuân", until: "2027-03-31" },
  stars: { list: [] },
};
const vnToday = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
export const stillOn = (until: string) => !until || vnToday() <= until;

export function mergeAdsat(saved: unknown): AdsatSettings {
  const s = (saved && typeof saved === "object" ? saved : {}) as Partial<Record<keyof AdsatSettings, object>>;
  return Object.fromEntries(Object.entries(ADSAT_DEFAULTS).map(([k, v]) => [k, { ...v, ...(s[k as keyof AdsatSettings] ?? {}) }])) as AdsatSettings;
}
export const getAdsat = cache(async (): Promise<AdsatSettings> => {
  try {
    return mergeAdsat((await getSettingRows()).find((r) => r.key === "adsat")?.value);
  } catch {
    return mergeAdsat(null);
  }
});

export type CoursePrice = { list: number; now: number; pct: number; offer: string; until: string };
/** What a course costs today; null while no price is set. */
export function priceOf(s: AdsatSettings, course: DsatCourse): CoursePrice | null {
  const list = Number(s.price[course]) || 0;
  if (!list) return null;
  const pct = s.price.pct > 0 && stillOn(s.price.until) ? Math.min(90, s.price.pct) : 0;
  return { list, pct, now: list - Math.round((list * pct) / 100 / 1000) * 1000, offer: pct ? s.price.offer : "", until: pct ? s.price.until : "" };
}
