/**
 * Course prices and the early-registration offer, set by the admin in Admin > Prices and offers
 * (site_settings key "pricing"). Until something is saved, the values below are used: they are the
 * owner's prices from 15 Dec 2026 (Vu), the same as PRICE and OFFER in catalogue.ts.
 * Every page that shows a price reads getPricing() and the helpers here, so one save changes the whole site.
 */
import { COURSES, coursesIn, OFFER, PRICE, type Course, type Series } from "./catalogue";
import { andList, COURSES_DETAIL, COURSES_TAGS, COURSES_TEXT, NEWEST_COURSE, numberWord, SERIES } from "./series";
import { fillTokens, type PriceTokens } from "./price-tokens";

/** List price of one course in each series (series.ts), in VND, plus: */
export type Pricing = Record<Series, number> & {
  /** Optional price for one course (by slug) that differs from its series price. */
  overrides: Record<string, number>;
  offer: {
    enabled: boolean;
    /** Shown on the site, e.g. "Spring offer". */
    name: string;
    pct: number;
    /** First and last day of the offer (YYYY-MM-DD, Vietnam time); empty start = already running. */
    starts: string;
    ends: string;
  };
  /** Most a student can take off a course with Aenglish points (100 points = 1%). */
  pointsMax: number;
};

export const DEFAULT_PRICING: Pricing = {
  ...PRICE,
  overrides: {},
  offer: { enabled: true, name: "Spring offer", pct: OFFER.pct, starts: "", ends: OFFER.ends.slice(0, 10) },
  pointsMax: OFFER.pointsMax,
};

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const money = (v: unknown, d: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 0 && n <= 1_000_000_000 ? n : d;
};
const pct = (v: unknown, d: number, max = 90) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 0 && n <= max ? n : d;
};

/** A saved value made safe: wrong or missing fields fall back to the defaults. */
export function normalizePricing(saved: unknown): Pricing {
  const s = (saved && typeof saved === "object" ? saved : {}) as Partial<Omit<Pricing, "offer">> & { offer?: Partial<Pricing["offer"]> };
  const d = DEFAULT_PRICING;
  const o: Partial<Pricing["offer"]> = s.offer ?? {};
  const overrides: Record<string, number> = {};
  for (const [k, v] of Object.entries(s.overrides ?? {})) {
    const n = money(v, -1);
    if (/^[a-z0-9-]{2,40}$/.test(k) && n > 0) overrides[k] = n;
  }
  return {
    ...(Object.fromEntries(SERIES.map((x) => [x.id, money(s[x.id], d[x.id])])) as Record<Series, number>),
    overrides,
    offer: {
      enabled: typeof o.enabled === "boolean" ? o.enabled : d.offer.enabled,
      name: typeof o.name === "string" && o.name.trim() ? o.name.trim().slice(0, 40) : d.offer.name,
      pct: pct(o.pct, d.offer.pct),
      starts: typeof o.starts === "string" && (o.starts === "" || DAY.test(o.starts)) ? o.starts : d.offer.starts,
      ends: typeof o.ends === "string" && DAY.test(o.ends) ? o.ends : d.offer.ends,
    },
    pointsMax: pct(s.pointsMax, d.pointsMax, 50),
  };
}

/** The list price of a course in each series. */
export const seriesPrice = (series: Series, p: Pricing) => p[series];
/** The list price of one course: its own price if the admin set one, else its series price. */
export const listPrice = (c: Pick<Course, "slug" | "series">, p: Pricing) => p.overrides[c.slug] ?? seriesPrice(c.series, p);

/** The price to show for a whole series: a series with one course shows that course's own price. */
export function shownPrice(series: Series, p: Pricing) {
  const list = coursesIn(series);
  return list.length === 1 ? listPrice(list[0], p) : seriesPrice(series, p);
}

/** Today in Vietnam time, YYYY-MM-DD. */
const vnDay = (now: Date) => new Date(now.getTime() + 7 * 3600_000).toISOString().slice(0, 10);
/** Is the offer running now (Vietnam time, start and end days included)? */
export function offerOpen(p: Pricing, now = new Date()) {
  const o = p.offer;
  if (!o.enabled || o.pct <= 0) return false;
  const today = vnDay(now);
  return (!o.starts || today >= o.starts) && today <= o.ends;
}
/** The end of the offer's last day, as an instant (Vietnam time). */
export const offerEndsAt = (p: Pricing) => `${p.offer.ends}T23:59:59+07:00`;
/** Was a registration made at this time inside the offer? */
export const inOffer = (p: Pricing, at: Date) => offerOpen(p, at);
/** The offer price, rounded to the nearest 1,000đ. */
export const offerPrice = (price: number, p: Pricing) => Math.round((price * (100 - p.offer.pct)) / 100 / 1000) * 1000;
/** "31 December 2026" */
export const offerLabel = (p: Pricing) =>
  new Date(`${p.offer.ends}T12:00:00+07:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

/** The values for the price codes in price-tokens.ts ({coreNow} and the rest), worked out from the saved prices. */
export function priceTokens(p: Pricing, now = new Date()): PriceTokens {
  const vnd = (n: number) => `${n.toLocaleString("en-US")}đ`;
  const open = offerOpen(p, now);
  const g10Price = shownPrice("exam10", p);
  const now$ = (n: number) => vnd(open ? offerPrice(n, p) : n);
  return {
    offerOpen: open,
    pointsMax: p.pointsMax,
    values: {
      core: vnd(p.core),
      coreNow: now$(p.core),
      ielts: vnd(p.ielts),
      ieltsNow: now$(p.ielts),
      grade10: vnd(g10Price),
      grade10Now: now$(g10Price),
      pct: String(p.offer.pct),
      ends: offerLabel(p),
      name: p.offer.name,
      pointsMax: String(p.pointsMax),
      // The courses themselves, from series.ts: a new series appears in every text that uses these codes.
      courses: COURSES_TEXT,
      courseTags: COURSES_TAGS,
      courseCount: numberWord(COURSES.length),
      courseDetails: COURSES_DETAIL,
      newCourse: NEWEST_COURSE,
      coursePrices: andList(SERIES.map((s) => `${vnd(shownPrice(s.id, p))} (${s.id === "core" ? s.tag : s.name})`), "or"),
      courseOffers: SERIES.map((s) => `${s.priceName} now ${now$(shownPrice(s.id, p))} (was ${vnd(shownPrice(s.id, p))}).`).join(" "),
    },
  };
}

/**
 * Price words in editable site text (FAQ and the like), so the text follows Admin > Prices and offers:
 * {core} {ielts} {exam10} = list prices; {offer} = " Register by … for …% off." while the offer runs, else "";
 * {points} = " Active learners can take up to …% more off with Aenglish points." ("" when the cap is 0).
 */
export function fillPrices(text: string, p: Pricing, now = new Date()) {
  const vnd = (n: number) => `${n.toLocaleString("en-US")}đ`;
  const open = offerOpen(p, now);
  const offer = open ? ` Register by ${offerLabel(p)} for ${p.offer.pct}% off.` : "";
  const points = p.pointsMax > 0 ? ` Active learners can take up to ${p.pointsMax}% ${open ? "more " : ""}off with Aenglish points.` : "";
  return fillTokens(
    text
      .replaceAll("{exam10}", vnd(p.exam10))
      .replaceAll("{offer}", offer)
      .replaceAll("{points}", points),
    priceTokens(p, now),
  );
}

/** The prices as plain sentences, for the AI that writes the banner (it may use only these numbers). */
export function priceFacts(p: Pricing, now = new Date()) {
  const vnd = (n: number) => `${n.toLocaleString("en-US")}đ`;
  const open = offerOpen(p, now);
  const line = (name: string, list: number) => (open ? `${name}: ${vnd(offerPrice(list, p))} (was ${vnd(list)})` : `${name}: ${vnd(list)}`);
  const parts = [
    `Aenglish courses with a teacher (prices per course): ${SERIES.map((s) => line(s.priceName, shownPrice(s.id, p))).join("; ")}.`,
  ];
  const own = Object.entries(p.overrides);
  if (own.length) parts.push(`Courses with their own price: ${own.map(([slug, n]) => line(COURSES.find((c) => c.slug === slug)?.name ?? slug, n)).join("; ")}.`);
  parts.push(open ? `${p.offer.name}: ${p.offer.pct}% off if you register by ${offerLabel(p)}.` : "There is no offer running right now.");
  if (p.pointsMax > 0) parts.push(`Active learners can take up to ${p.pointsMax}% ${open ? "more " : ""}off a course with Aenglish points (100 points = 1%).`);
  parts.push("Register at /courses/register; course details at /courses.");
  return parts.join(" ");
}
