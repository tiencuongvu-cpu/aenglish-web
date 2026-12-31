/**
 * Site text the admin can edit in Admin > Site text.
 * Defaults come from site.ts; anything saved in the `site_settings` table replaces them.
 */
import { fillLines, fillTokens, usesOffer, type PriceTokens } from "@/lib/course/price-tokens";
import { cache } from "react";
import { getSettingRows } from "./cache";
import { DEFAULT_PRICING, normalizePricing, type Pricing } from "@/lib/course/pricing";
import { CONTACT, FAQ, LEVEL_INFO, LEVEL_TEST, WEEKLY_LOOP, WORD_OF_THE_WEEK } from "./site";

export type HomeText = {
  announcement: string;
  chip: string;
  headline: string;
  highlight: string;
  subline: string;
  ticker: string[];
};
export type Faq = { q: string; a: string }[];
export type Word = {
  word: string; ipa: string; type: string; level: string; meaning: string; example: string; slug: string;
  /** Show the admin's own word below instead of the automatic word of the week (word-list.ts). */
  custom?: boolean;
  /** Last day the admin's word shows (YYYY-MM-DD, Vietnam time); empty = until "custom" is unticked. */
  until?: string;
};
export type Level = { code: string; name: string; tagline: string; who: string; exams: string; can: string[]; week: string[] };
export type LoopStep = { n: string; t: string; d: string; c: string };
export type TestQ = { q: string; o: string[]; a: number };
export type Contact = { email: string; hours: string; replyTime: string };
export type GameSettings = { enabled: boolean; launcher: boolean; dailyLimit: number; pigName: string };
/** The big advertisement at the very top of the home page (Admin > Site text > Top page advertisement). */
export type Promo = {
  enabled: boolean;
  badge: string;
  title: string;
  highlight: string;
  text: string;
  points: string[];
  ctaLabel: string;
  ctaHref: string;
  cta2Label: string;
  cta2Href: string;
  theme: "blue" | "dark" | "yellow";
  showCard: boolean;
  showStats: boolean;
  /** Last day the banner shows (YYYY-MM-DD, Vietnam time); empty = no end date. */
  until: string;
};
/** How students pay their fees: shown under every fee notice (Admin > Site text > Fees). */
export type FeeText = { howToPay: string };
/** One YouTube video on Aenglish TV: its short title (shown on the screen to pick it), the link, and whether it is shown. */
export type TvVideoItem = { title: string; url: string; show: boolean };
/** The floating "Aenglish TV" on the home page: the 60-second intro, then the admin's YouTube videos.
 * Older saves keep videos as "Title | link" lines; both forms are read. */
export type TvSettings = { enabled: boolean; autoplay: boolean; videos: (string | TvVideoItem)[] };

export type Settings = {
  promo: Promo;
  home: HomeText;
  faq: Faq;
  word: Word;
  levels: Level[];
  loop: LoopStep[];
  levelTest: TestQ[];
  contact: Contact;
  game: GameSettings;
  fees: FeeText;
  tv: TvSettings;
  /** Course prices, the early-registration offer and the points cap (Admin > Prices and offers). */
  pricing: Pricing;
};

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

export const DEFAULT_SETTINGS: Settings = {
  promo: {
    enabled: true,
    badge: "{name} · until {ends}",
    title: "{pct}% off every Aenglish course",
    highlight: "{pct}% off",
    text: "Core English A1–C2 now {coreNow} (was {core}). Grade 10 Entrance English now {grade10Now} (was {grade10}). Academic IELTS Band 5–7, 7–8 and 8+ now {ieltsNow} (was {ielts}). Active learners take up to {pointsMax}% more off with Aenglish points.",
    points: ["Register by {ends}", "Clear entry level, timetable and end-of-course goals for every course", "Up to {pointsMax}% more off with Aenglish points"],
    ctaLabel: "See the courses",
    ctaHref: "/courses",
    cta2Label: "Register",
    cta2Href: "/courses/register",
    theme: "blue",
    showCard: false,
    showStats: true,
    until: "",
  },
  home: {
    announcement: "",
    chip: "Core English A1–C2 · Academic IELTS · Grade 10 Entrance",
    headline: "Real English, real progress. All the way to IELTS.",
    highlight: "progress",
    subline:
      "Online courses with your own teacher: Core English from A1 to C2, Academic IELTS up to Band 8+ and Grade 10 Entrance English. Free for everyone: a level check, IELTS practice with detailed marking and two new News Lessons every week. Your dashboard shows exactly how you are improving.",
    ticker: ["Free level check, with your result straight away", "New: the free Aenglish app for phones, tablets and computers", "New: Grade 10 Entrance English, with 6 full mock exams", "New: six Academic IELTS books, free for members", "New: free IELTS practice with lessons, practice and full mock tests", "Feed the pig in Pig Talk and get into the Hall of Fame"],
  },
  faq: clone(FAQ) as unknown as Faq,
  word: { ...clone(WORD_OF_THE_WEEK), custom: false, until: "" },
  levels: clone(LEVEL_INFO) as unknown as Level[],
  loop: clone(WEEKLY_LOOP) as unknown as LoopStep[],
  levelTest: clone(LEVEL_TEST) as unknown as TestQ[],
  contact: clone(CONTACT),
  game: { enabled: true, launcher: true, dailyLimit: 40, pigName: "Bun" },
  fees: { howToPay: "Pay your teacher in class, or ask cô An for the school's bank details. Please write your full name and class in the transfer note." },
  tv: { enabled: true, autoplay: true, videos: [] },
  pricing: clone(DEFAULT_PRICING),
};

/**
 * The banner as visitors see it: price codes ({coreNow}, {pct}, {ends}…) filled from Admin > Prices and offers,
 * and whether it shows. A banner that uses an offer code hides by itself when the offer ends or is switched off,
 * so it never shows "% off" without an offer.
 */
export function promoView(p: Promo, t: PriceTokens, now = Date.now()): { promo: Promo; live: boolean } {
  const all = [p.badge, p.title, p.highlight, p.text, ...(p.points ?? [])].join(" ");
  const live = promoLive(p, now) && (!usesOffer(all) || t.offerOpen);
  return {
    live,
    promo: { ...p, badge: fillTokens(p.badge, t), title: fillTokens(p.title, t), highlight: fillTokens(p.highlight, t), text: fillTokens(p.text, t), points: fillLines(p.points, t) },
  };
}

/** Is the top banner showing now? Ticked, and today (Vietnam time) is not after its last day. */
export function promoLive(p: Promo, now = Date.now()) {
  if (!p.enabled) return false;
  const until = (p.until ?? "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(until)) return true;
  return new Date(now + 7 * 3600_000).toISOString().slice(0, 10) <= until;
}

export const SETTING_KEYS = Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[];

/** Merge one saved value over its default (objects field by field, lists replaced whole). */
function merge<K extends keyof Settings>(key: K, saved: unknown): Settings[K] {
  const def = DEFAULT_SETTINGS[key];
  if (saved == null) return clone(def);
  if (Array.isArray(def)) return (Array.isArray(saved) ? saved : def) as Settings[K];
  if (typeof saved !== "object") return clone(def);
  return { ...clone(def), ...(saved as object) } as Settings[K];
}

/** All editable site text. Saved rows are cached for every visitor (see cache.ts); defaults if the table is missing. */
export const getSettings = cache(async (): Promise<Settings> => {
  const out = clone(DEFAULT_SETTINGS);
  try {
    for (const row of await getSettingRows()) {
      if (SETTING_KEYS.includes(row.key as keyof Settings)) {
        (out as Record<string, unknown>)[row.key] = row.key === "pricing" ? normalizePricing(row.value) : merge(row.key as keyof Settings, row.value);
      }
    }
  } catch {
    // table not created yet (migration 003 not run) or database unreachable: use defaults
  }
  return out;
});
