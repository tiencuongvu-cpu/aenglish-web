/**
 * Site text the admin can edit in Admin > Site text.
 * Defaults come from site.ts; anything saved in the `site_settings` table replaces them.
 */
import { cache } from "react";
import { getSettingRows } from "./cache";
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
export type Word = { word: string; ipa: string; type: string; level: string; meaning: string; example: string; slug: string };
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
};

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
};

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

export const DEFAULT_SETTINGS: Settings = {
  promo: {
    enabled: true,
    badge: "New · Free for members",
    title: "Free IELTS Academic tests, marked in seconds",
    highlight: "marked in seconds",
    text: "Take full Reading and Listening tests with real exam timing. The moment you finish, you get your band score, and every answer is explained with the exact words in the passage or recording.",
    points: ["Instant band score for every test", "Every answer explained, word for word", "Your progress on one dashboard"],
    ctaLabel: "Start a free test",
    ctaHref: "/tests",
    cta2Label: "Not a member? Join free",
    cta2Href: "/join",
    theme: "blue",
    showCard: true,
    showStats: true,
  },
  home: {
    announcement: "",
    chip: "CEFR A1 to C2 · Two new lessons every week",
    headline: "Learn English from the news. Grow every week.",
    highlight: "news",
    subline:
      "Two new lessons every week, from A1 to C2, on real stories and IELTS topics. Read, listen, learn the words, try IELTS Academic questions, then speak and write about it. Your teacher marks your work, and your dashboard shows exactly how you are improving.",
    ticker: ["Free 5-minute level check", "Classes from A1 to C2", "New: six Academic IELTS books, free for members", "New: IELTS centre with lessons, practice and full mock tests", "Feed the pig in Pig Talk and get into the Hall of Fame"],
  },
  faq: clone(FAQ) as unknown as Faq,
  word: clone(WORD_OF_THE_WEEK),
  levels: clone(LEVEL_INFO) as unknown as Level[],
  loop: clone(WEEKLY_LOOP) as unknown as LoopStep[],
  levelTest: clone(LEVEL_TEST) as unknown as TestQ[],
  contact: clone(CONTACT),
  game: { enabled: true, launcher: true, dailyLimit: 40, pigName: "Bun" },
};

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
        (out as Record<string, unknown>)[row.key] = merge(row.key as keyof Settings, row.value);
      }
    }
  } catch {
    // table not created yet (migration 003 not run) or database unreachable: use defaults
  }
  return out;
});
