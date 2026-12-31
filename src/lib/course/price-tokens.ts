/**
 * Price words that fill themselves in (Vu, 24 Dec 2026: "khi thay đổi giá hay khuyến mãi thì nó tự lên chữ").
 * The home banner, the FAQ and the AI banner writer write codes such as {coreNow} instead of numbers; every page
 * swaps them for the values in Admin > Prices and offers, so one save there changes every place at once.
 * No imports here, so the admin form can use it in the browser with a map the server worked out (priceTokens()).
 */

/** The codes the admin can type, with what each one shows (for the help text in Admin > Site text). */
export const PRICE_TOKEN_HELP: [string, string][] = [
  ["{core}", "Core English price"],
  ["{coreNow}", "Core English price with the offer"],
  ["{grade10}", "Grade 10 Entrance price"],
  ["{grade10Now}", "Grade 10 Entrance price with the offer"],
  ["{ielts}", "Academic IELTS price"],
  ["{ieltsNow}", "Academic IELTS price with the offer"],
  ["{pct}", "offer per cent, e.g. 30"],
  ["{ends}", "last day of the offer, e.g. 31 December 2026"],
  ["{name}", "offer name, e.g. Spring offer"],
  ["{pointsMax}", "most per cent off with points, e.g. 20"],
];

/** Codes for the courses themselves (from src/lib/course/series.ts): a new course appears in the text by itself. */
export const COURSE_TOKEN_HELP: [string, string][] = [
  ["{courses}", "all the courses in one line"],
  ["{courseTags}", "short names of the courses"],
  ["{courseDetails}", "all the courses, with who they are for"],
  ["{courseCount}", "how many courses there are"],
  ["{newCourse}", "the newest course"],
  ["{coursePrices}", "the price of each course"],
  ["{courseOffers}", "the offer price of each course"],
];

/** Codes that only make sense while the offer runs: text with one of them hides when the offer is off. */
const OFFER_CODES = /\{(pct|ends|name|coreNow|ieltsNow|grade10Now|courseOffers)\}/;
export const usesOffer = (text: string) => OFFER_CODES.test(text);

export type PriceTokens = { values: Record<string, string>; offerOpen: boolean; pointsMax: number };

/** Put the values in. A sentence about points is left out when points are switched off (cap 0). */
export function fillTokens(text: string, t: PriceTokens) {
  let out = text ?? "";
  if (t.pointsMax <= 0) out = out.replace(/[^.!?]*\{pointsMax\}[^.!?]*[.!?]\s*/g, "");
  return out.replace(/\{([A-Za-z0-9]+)\}/g, (m, k: string) => t.values[k] ?? m).trim();
}

/** A list of lines (banner points): a line about points is dropped when points are off. */
export const fillLines = (lines: string[], t: PriceTokens) =>
  (lines ?? []).filter((l) => !(t.pointsMax <= 0 && l.includes("{pointsMax}"))).map((l) => fillTokens(l, t));

/** For the AI banner writer: turn the exact numbers it was given back into codes, so its draft also follows the prices. */
export function toTokens(text: string, t: PriceTokens) {
  let out = text ?? "";
  const pairs = Object.entries(t.values)
    .filter(([, v]) => v && /\d/.test(v) && v.length >= 3)
    .sort((a, b) => b[1].length - a[1].length);
  for (const [k, v] of pairs) out = out.split(v).join(`{${k}}`);
  if (t.values.pct) out = out.replace(new RegExp(`\\b${t.values.pct}%`, "g"), "{pct}%");
  if (t.values.pointsMax) out = out.replace(new RegExp(`\\b${t.values.pointsMax}% more`, "g"), "{pointsMax}% more");
  return out;
}
